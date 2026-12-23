import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  runApp(const RamadanApp());
}

class RamadanApp extends StatelessWidget {
  const RamadanApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'رفيق رمضان',
      theme: ThemeData(
        primarySwatch: Colors.teal,
        scaffoldBackgroundColor: const Color(0xFFF4F7F6),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFF00695C),
          foregroundColor: Colors.white,
          centerTitle: true,
        ),
      ),
      home: const Directionality(
        textDirection: TextDirection.rtl,
        child: HomeScreen(),
      ),
    );
  }
}

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  Map<String, bool> prayersDone = {
    'الفجر': false,
    'الظهر': false,
    'العصر': false,
    'المغرب': false,
    'العشاء': false,
  };

  final Map<String, String> prayerTimes = {
    'الفجر': '04:45 ص',
    'الظهر': '12:05 م',
    'العصر': '03:20 م',
    'المغرب': '05:55 م',
    'العشاء': '07:15 م',
  };

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('رفيق رمضان 🌙')),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // بطاقة مواقيد الصلاة
            Card(
              elevation: 3,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(15)),
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  children: [
                    const Text(
                      'مواقيد الصلاة اليوم (اضغط لتسجيل صلاتك)',
                      style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Color(0xFF00695C)),
                    ),
                    const Divider(),
                    ...prayerTimes.keys.map((prayer) {
                      return CheckboxListTile(
                        title: Text(prayer, style: const TextStyle(fontWeight: FontWeight.bold)),
                        subtitle: Text(prayerTimes[prayer]!),
                        value: prayersDone[prayer],
                        activeColor: const Color(0xFF00695C),
                        onChanged: (val) {
                          setState(() {
                            prayersDone[prayer] = val!;
                          });
                        },
                      );
                    }),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 16),
            // الأزرار الرئيسية
            _buildMenuCard(
              context,
              title: '30 سنة مهجورة عن النبي ﷺ',
              subtitle: 'تُفتح سنة واحدة جديدة كل يوم تلقائياً',
              icon: Icons.auto_awesome,
              color: Colors.amber.shade800,
              page: const SunnahScreen(),
            ),
            _buildMenuCard(
              context,
              title: 'خاتمة القرآن في رمضان',
              subtitle: 'جدول الـ 30 جزء لختم المصحف بسهولة',
              icon: Icons.menu_book,
              color: Colors.teal.shade700,
              page: const QuranPlanScreen(),
            ),
            _buildMenuCard(
              context,
              title: 'أهمية الصلاة ومكانتها',
              subtitle: 'تذكرة إيمانية تحببك في الصلاة',
              icon: Icons.favorite,
              color: Colors.red.shade700,
              page: const PrayerImportanceScreen(),
            ),
            _buildMenuCard(
              context,
              title: 'قصص الأنبياء والسيرة النبوية',
              subtitle: 'مواقف من حياة سيدنا محمد ﷺ والأنبياء',
              icon: Icons.history_edu,
              color: Colors.indigo.shade700,
              page: const StoriesScreen(),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildMenuCard(BuildContext context, {required String title, required String subtitle, required IconData icon, required Color color, required Widget page}) {
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      child: ListTile(
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        leading: CircleAvatar(backgroundColor: color.withOpacity(0.15), child: Icon(icon, color: color)),
        title: Text(title, style: const TextStyle(fontWeight: FontWeight.bold)),
        subtitle: Text(subtitle),
        trailing: const Icon(Icons.arrow_forward_ios, size: 16),
        onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => Directionality(textDirection: TextDirection.rtl, child: page))),
      ),
    );
  }
}

// 1. شاشة الـ 30 سنة مهجورة بالقفل الزمني
class SunnahScreen extends StatefulWidget {
  const SunnahScreen({super.key});

  @override
  State<SunnahScreen> createState() => _SunnahScreenState();
}

class _SunnahScreenState extends State<SunnahScreen> {
  int unlockedDays = 1;

  final List<Map<String, String>> sunnahList = List.generate(30, (index) {
    final samples = [
      {'title': 'السواك عند كل صلاة', 'desc': 'قال ﷺ: لولا أن أشق على أمتي لأمرتهم بالسواك عند كل صلاة.'},
      {'title': 'التبسم في وجه أخيك', 'desc': 'قال ﷺ: تبسمك في وجه أخيك لك صدقة.'},
      {'title': 'الشرب جالساً على ثلاث دفعات', 'desc': 'كان النبي ﷺ يتنفس في الشراب ثلاثاً ويقول: إنه أروى وأبرأ وأمرأ.'},
      {'title': 'صلاة ركعتين بعد الوضوء', 'desc': 'من توضأ فأحسن الوضوء ثم صلى ركعتين لا يحدث فيهما نفسه غُفر له ما تقدم من ذنبه.'},
      {'title': 'نفض الفراش قبل النوم', 'desc': 'إذا أوى أحدكم إلى فراشه فلينفض فراشه بداخلة إزاره فإنه لا يدري ما خلفه عليه.'},
    ];
    if (index < samples.length) return samples[index];
    return {
      'title': 'سنة اليوم ${index + 1}: الإكثار من الاستغفار',
      'desc': 'كان النبي ﷺ يستغفر الله ويتوب إليه في اليوم أكثر من سبعين مرة.'
    };
  });

  @override
  void initState() {
    super.initState();
    _calculateUnlockedDays();
  }

  Future<void> _calculateUnlockedDays() async {
    final prefs = await SharedPreferences.getInstance();
    String? startDateStr = prefs.getString('ramadan_start_date');
    DateTime now = DateTime.now();

    if (startDateStr == null) {
      await prefs.setString('ramadan_start_date', now.toIso8601String());
      setState(() => unlockedDays = 1);
    } else {
      DateTime startDate = DateTime.parse(startDateStr);
      int diff = now.difference(DateTime(startDate.year, startDate.month, startDate.day)).inDays + 1;
      setState(() => unlockedDays = diff.clamp(1, 30));
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('السنن المهجورة (مفتوح $unlockedDays من 30)')),
      body: ListView.builder(
        padding: const EdgeInsets.all(12),
        itemCount: 30,
        itemBuilder: (context, index) {
          bool isUnlocked = index < unlockedDays;
          return Card(
            color: isUnlocked ? Colors.white : Colors.grey.shade300,
            child: ListTile(
              leading: Icon(isUnlocked ? Icons.lock_open : Icons.lock, color: isUnlocked ? Colors.green : Colors.grey),
              title: Text(
                isUnlocked ? 'اليوم ${index + 1}: ${sunnahList[index]['title']}' : 'سنة اليوم ${index + 1} (مغلقة)',
                style: TextStyle(fontWeight: FontWeight.bold, color: isUnlocked ? Colors.black : Colors.grey.shade700),
              ),
              subtitle: Text(isUnlocked ? sunnahList[index]['desc']! : 'تُفتح تلقائياً عند حلول هذا اليوم'),
            ),
          );
        },
      ),
    );
  }
}

// 2. شاشة خاتمة القرآن
class QuranPlanScreen extends StatefulWidget {
  const QuranPlanScreen({super.key});

  @override
  State<QuranPlanScreen> createState() => _QuranPlanScreenState();
}

class _QuranPlanScreenState extends State<QuranPlanScreen> {
  List<bool> completedJuz = List.filled(30, false);

  @override
  Widget build(BuildContext context) {
    int doneCount = completedJuz.where((e) => e).length;
    return Scaffold(
      appBar: AppBar(title: Text('خاتمة القرآن ($doneCount / 30 جزء)')),
      body: ListView.builder(
        itemCount: 30,
        itemBuilder: (context, index) {
          return CheckboxListTile(
            title: Text('اليوم ${index + 1} - الجزء ${index + 1}'),
            subtitle: const Text('اقرأ 4 صفحات بعد كل صلاة مفروضة'),
            value: completedJuz[index],
            onChanged: (val) => setState(() => completedJuz[index] = val!),
          );
        },
      ),
    );
  }
}

// 3. شاشة أهمية الصلاة
class PrayerImportanceScreen extends StatelessWidget {
  const PrayerImportanceScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('أهمية الصلاة')),
      body: const Padding(
        padding: EdgeInsets.all(16),
        child: SingleChildScrollView(
          child: Text(
            '• الصلاة هي عماد الدين وأول ما يُحاسب عليه العبد يوم القيامة.\n\n'
            '• هي الصلة المباشرة بينك وبين الله، فيها تطمئن القلوب وتُغفر الذنوب.\n\n'
            '• قال ﷺ: "أرأيتُم لو أن نهراً بباب أحدكم يغتسل منه كل يوم خمس مرات، هل يبقى من درنه شيء؟ قالوا: لا يبقى من درنه شيء. قال: فذلك مثل الصلوات الخمس يمحو الله بهن الخطايا".\n\n'
            '• اجعل رمضان هذا العام نقطة بداية لعدم ترك أي صلاة في وقتها.',
            style: TextStyle(fontSize: 18, height: 1.6),
          ),
        ),
      ),
    );
  }
}

// 4. شاشة قصص الأنبياء والسيرة
class StoriesScreen extends StatelessWidget {
  const StoriesScreen({super.key});

  @override

