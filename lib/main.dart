import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:timezone/data/latest_all.dart' as tz;
import 'package:timezone/timezone.dart' as tz;

final FlutterLocalNotificationsPlugin notifPlugin = FlutterLocalNotificationsPlugin();

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  tz.initializeTimeZones();
  tz.setLocalLocation(tz.getLocation('Africa/Cairo'));
  const androidInit = AndroidInitializationSettings('@mipmap/ic_launcher');
  await notifPlugin.initialize(const InitializationSettings(android: androidInit));
  final androidImpl = notifPlugin.resolvePlatformSpecificImplementation<AndroidFlutterLocalNotificationsPlugin>();
  await androidImpl?.requestNotificationsPermission();
  await androidImpl?.requestExactAlarmsPermission();
  runApp(const MaterialApp(debugShowCheckedModeBanner: false, home: RafeeqApp()));
}

const _adhanDetails = NotificationDetails(
  android: AndroidNotificationDetails(
    'adhan_channel_v3', 'مواقيت الأذان',
    importance: Importance.max,
    priority: Priority.max,
    sound: RawResourceAndroidNotificationSound('azan'),
    playSound: true,
    fullScreenIntent: true,
  ),
);

Future<void> handleAdhanMessage(String msg) async {
  try {
    final now = tz.TZDateTime.now(tz.local);
    if (msg.trim() == 'TEST_NOW') {
      await notifPlugin.zonedSchedule(
        99,
        '🕌 تجربة صوت الأذان',
        'الأذان يعمل بنجاح أوفلاين في تطبيق رفيق المسلم',
        now.add(const Duration(seconds: 3)),
        _adhanDetails,
        androidScheduleMode: AndroidScheduleMode.exactAllowWhileIdle,
        uiLocalNotificationDateInterpretation: UILocalNotificationDateInterpretation.absoluteTime,
      );
      return;
    }

    final Map<String, dynamic> t = jsonDecode(msg);
    await notifPlugin.cancelAll();
    const names = {'Fajr': 'الفجر', 'Dhuhr': 'الظهر', 'Asr': 'العصر', 'Maghrib': 'المغرب', 'Isha': 'العشاء'};
    int id = 1;

    for (final entry in names.entries) {
      final raw = (t[entry.key] ?? '').toString().trim();
      if (raw.length >= 5) {
        final parts = raw.substring(0, 5).split(':');
        final h = int.parse(parts[0]), m = int.parse(parts[1]);
        var dt = tz.TZDateTime(tz.local, now.year, now.month, now.day, h, m);
        if (dt.isBefore(now)) dt = dt.add(const Duration(days: 1));
        await notifPlugin.zonedSchedule(
          id++,
          '🕌 حان الآن موعد أذان ${entry.value}',
          'حي على الصلاة • رفيق المسلم',
          dt,
          _adhanDetails,
          androidScheduleMode: AndroidScheduleMode.exactAllowWhileIdle,
          uiLocalNotificationDateInterpretation: UILocalNotificationDateInterpretation.absoluteTime,
          matchDateTimeComponents: DateTimeComponents.time,
        );
      }
    }
  } catch (e) {
    debugPrint('Adhan Error: $e');
  }
}

class RafeeqApp extends StatefulWidget {
  const RafeeqApp({super.key});
  @override
  State<RafeeqApp> createState() => _RafeeqAppState();
}

class _RafeeqAppState extends State<RafeeqApp> {
  late final WebViewController ctrl;
  @override
  void initState() {
    super.initState();
    ctrl = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..addJavaScriptChannel('AdhanChannel', onMessageReceived: (msg) => handleAdhanMessage(msg.message))
      ..loadFlutterAsset('assets/www/index.html');
  }
  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: false,
      onPopInvokedWithResult: (didPop, _) async {
        if (didPop) return;
        if (await ctrl.canGoBack()) {
          await ctrl.goBack();
        }
      },
      child: Scaffold(
        backgroundColor: const Color(0xFF004D40),
        body: SafeArea(child: WebViewWidget(controller: ctrl)),
      ),
    );
  }
}
