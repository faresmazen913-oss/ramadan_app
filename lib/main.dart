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
  const androidInit = AndroidInitializationSettings('@mipmap/ic_launcher');
  await notifPlugin.initialize(const InitializationSettings(android: androidInit));
  await notifPlugin.resolvePlatformSpecificImplementation<AndroidFlutterLocalNotificationsPlugin>()?.requestNotificationsPermission();
    await fln.resolvePlatformSpecificImplementation<AndroidFlutterLocalNotificationsPlugin>()?.requestExactAlarmsPermission();
    await fln.resolvePlatformSpecificImplementation<AndroidFlutterLocalNotificationsPlugin>()?.requestExactAlarmsPermission();
  await notifPlugin.resolvePlatformSpecificImplementation<AndroidFlutterLocalNotificationsPlugin>()?.requestExactAlarmsPermission();
  runApp(const MaterialApp(debugShowCheckedModeBanner: false, home: RafeeqApp()));
}

Future<void> scheduleAdhanAlarms(String jsonStr) async {
  try {
    final Map<String, dynamic> t = jsonDecode(jsonStr);
    await notifPlugin.cancelAll();
    const names = {'Fajr': 'الفجر', 'Dhuhr': 'الظهر', 'Asr': 'العصر', 'Maghrib': 'المغرب', 'Isha': 'العشاء'};
    int id = 1;
    final now = DateTime.now();
    for (final entry in names.entries) {
      final raw = (t[entry.key] ?? '').toString().trim();
      if (raw.length >= 5) {
        final parts = raw.substring(0, 5).split(':');
        final h = int.parse(parts[0]), m = int.parse(parts[1]);
        var dt = DateTime(now.year, now.month, now.day, h, m);
        if (dt.isBefore(now)) dt = dt.add(const Duration(days: 1));
        await notifPlugin.zonedSchedule(
          id++,
          '🕌 حان الآن موعد أذان ${entry.value}',
          'الصلاة خير من النوم • رفيق المسلم',
          tz.TZDateTime.from(dt, tz.local),
          const NotificationDetails(
            android: AndroidNotificationDetails(
              'adhan_channel_id', 'مواقيت الأذان',
              importance: Importance.max, priority: Priority.high,
              sound: RawResourceAndroidNotificationSound('azan'),
              playSound: true, fullScreenIntent: true,
            ),
          ),
          androidScheduleMode: AndroidScheduleMode.exactAllowWhileIdle,
          uiLocalNotificationDateInterpretation: UILocalNotificationDateInterpretation.absoluteTime,
          matchDateTimeComponents: DateTimeComponents.time,
        );
      }
    }
  } catch (_) {}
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
      ..addJavaScriptChannel('AdhanChannel', onMessageReceived: (msg) => scheduleAdhanAlarms(msg.message))
      ..loadRequest(Uri.parse('https://faresmazen913-oss.github.io/ramadan_app/?v=${DateTime.now().millisecondsSinceEpoch}'));
  }
  @override
  Widget build(BuildContext context) {
    return Scaffold(backgroundColor: const Color(0xFF004D40), body: SafeArea(child: WebViewWidget(controller: ctrl)));
  }
}
