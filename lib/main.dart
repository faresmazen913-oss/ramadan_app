import "package:flutter/material.dart";
import "package:shared_preferences/shared_preferences.dart";

void main() => runApp(const RamadanApp());

class RamadanApp extends StatelessWidget {
  const RamadanApp({super.key});
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: "رفيق رمضان",
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF00695C)),
        useMaterial3: true,
        scaffoldBackgroundColor: const Color(0xFFF4F7F6),
        appBarTheme: const AppBarTheme(backgroundColor: Color(0xFF00695C), foregroundColor: Colors.white, centerTitle: true),
      ),
      home: const Directionality(textDirection: TextDirection.rtl, child: HomeScreen()),
    );
  }
}

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});
  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  Map<String, bool> prayersDone = {"الفجر": false, "الظهر": false, "العصر": false, "المغرب": false, "العشاء": false};
  final Map<String, String> prayerTimes = {"الفجر": "04:45 ص", "الظهر": "12:05 م", "العصر": "03:20 م", "المغرب": "05:55 م", "العشاء": "07:15 م"};

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("رفيق رمضان 🌙")),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Card(
              elevation: 3,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(15)),
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  children: [
                    const Text("مواقيد الصلاة اليوم (اضغط لتسجيل صلاتك)", style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Color(0xFF00695C))),
                    const Divider(),
                    ...prayerTimes.keys.map((p) => CheckboxListTile(
                      title: Text(p, style: const TextStyle(fontWeight: FontWeight.bold)),
                      subtitle: Text(prayerTimes[p] ?? ""),
                      value: prayersDone[p],
                      activeColor: const Color(0xFF00695C),
                      onChanged: (v) => setState(() => prayersDone[p] = v ?? false),
                    )),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 16),
            _menu(context, "30 سنة مهجورة عن النبي ﷺ", "تُفتح سنة واحدة جديدة كل يوم تلقائياً", Icons.auto_awesome, Colors.amber.shade800, const SunnahScreen()),
            _menu(context, "خاتمة القرآن في رمضان", "جدول الـ 30 جزء لختم المصحف بسهولة", Icons.menu_book, Colors.teal.shade700, const QuranPlanScreen()),
            _menu(context, "أهمية الصلاة ومكانتها", "تذكرة إيمانية تحببك في الصلاة", Icons.favorite, Colors.red.shade700, const PrayerImportanceScreen()),
            _menu(context, "قصص الأنبياء والسيرة النبوية", "مواقف من حياة سيدنا محمد ﷺ والأنبياء", Icons.history_edu, Colors.indigo.shade700, const StoriesScreen()),
          ],
        ),
      ),
    );
  }

  Widget _menu(BuildContext ctx, String t, String s, IconData i, Color c, Widget page) {
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      child: ListTile(
        leading: CircleAvatar(backgroundColor: c.withAlpha(38), child: Icon(i, color: c)),
        title: Text(t, style: const TextStyle(fontWeight: FontWeight.bold)),
        subtitle: Text(s),
        trailing: const Icon(Icons.arrow_forward_ios, size: 16),
        onTap: () => Navigator.push(ctx, MaterialPageRoute(builder: (_) => Directionality(textDirection: TextDirection.rtl, child: page))),
      ),
    );
  }
}

class SunnahScreen extends StatefulWidget {
  const SunnahScreen({super.key});
  @override
  State<SunnahScreen> createState() => _SunnahScreenState();
}

class _SunnahScreenState extends State<SunnahScreen> {
  int unlockedDays = 1;
  final List<Map<String, String>> sunnahList = List.generate(30, (i) {
    final s = [
      {"t": "السواك عند كل صلاة", "d": "قال ﷺ: لولا أن أشق على أمتي لأمرتهم بالسواك عند كل صلاة."},
      {"t": "التبسم في وجه أخيك", "d": "قال ﷺ: تبسمك في وجه أخيك لك صدقة."},
      {"t": "الشرب جالساً على ثلاث دفعات", "d": "كان النبي ﷺ يتنفس في الشراب ثلاثاً ويقول: إنه أروى وأبرأ وأمرأ."},
      {"t": "صلاة ركعتين بعد الوضوء", "d": "من توضأ فأحسن الوضوء ثم صلى ركعتين لا يحدث فيهما نفسه غُفر له ما تقدم من ذنبه."},
      {"t": "نفض الفراش قبل النوم", "d": "إذا أوى أحدكم إلى فراشه فلينفض فراشه بداخلة إزاره فإنه لا يدري ما خلفه عليه."},
    ];
    return i < s.length ? s[i] : {"t": "سنة اليوم ${i + 1}: الإكثار من الاستغفار", "d": "كان النبي ﷺ يستغفر الله ويتوب إليه في اليوم أكثر من سبعين مرة."};
  });

  @override
  void initState() {
    super.initState();
    _calc();
  }

  Future<void> _calc() async {
    final prefs = await SharedPreferences.getInstance();
    String? str = prefs.getString("ramadan_start_date");
    DateTime now = DateTime.now();
    if (str == null) {
      await prefs.setString("ramadan_start_date", now.toIso8601String());
    } else {
      DateTime st = DateTime.parse(str);
      int diff = now.difference(DateTime(st.year, st.month, st.day)).inDays + 1;
      setState(() => unlockedDays = diff.clamp(1, 30));
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text("السنن المهجورة (مفتوح $unlockedDays من 30)")),
      body: ListView.builder(
        padding: const EdgeInsets.all(12),
        itemCount: 30,
        itemBuilder: (ctx, i) {
          bool ok = i < unlockedDays;
          final titleText = sunnahList[i]["t"] ?? "";
          final descText = sunnahList[i]["d"] ?? "";
          return Card(
            color: ok ? Colors.white : Colors.grey.shade300,
            child: ListTile(
              leading: Icon(ok ? Icons.lock_open : Icons.lock, color: ok ? Colors.green : Colors.grey),
              title: Text(ok ? "اليوم ${i + 1}: $titleText" : "سنة اليوم ${i + 1} (مغلقة)", style: TextStyle(fontWeight: FontWeight.bold, color: ok ? Colors.black : Colors.grey.shade700)),
              subtitle: Text(ok ? descText : "تُفتح تلقائياً عند حلول هذا اليوم"),
            ),
          );
        },
      ),
    );
  }
}

class QuranPlanScreen extends StatefulWidget {
  const QuranPlanScreen({super.key});
  @override
  State<QuranPlanScreen> createState() => _QuranPlanScreenState();
}

class _QuranPlanScreenState extends State<QuranPlanScreen> {
  List<bool> done = List.filled(30, false);
  @override
  Widget build(BuildContext context) {
    int c = done.where((e) => e).length;
    return Scaffold(
      appBar: AppBar(title: Text("خاتمة القرآن ($c / 30 جزء)")),
      body: ListView.builder(
        itemCount: 30,
        itemBuilder: (ctx, i) => CheckboxListTile(
          title: Text("اليوم ${i + 1} - الجزء ${i + 1}"),
          subtitle: const Text("اقرأ 4 صفحات بعد كل صلاة مفروضة"),
          value: done[i],
          onChanged: (v) => setState(() => done[i] = v ?? false),
        ),
      ),
    );
  }
}

class PrayerImportanceScreen extends StatelessWidget {
  const PrayerImportanceScreen({super.key});
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("أهمية الصلاة")),
      body: const Padding(
        padding: EdgeInsets.all(16),
        child: Text(
          "• الصلاة هي عماد الدين وأول ما يُحاسب عليه العبد يوم القيامة.\n\n• هي الصلة المباشرة بينك وبين الله، فيها تطمئن القلوب وتُغفر الذنوب.\n\n• اجعل رمضان هذا العام نقطة بداية لعدم ترك أي صلاة في وقتها.",
          style: TextStyle(fontSize: 18, height: 1.6),
        ),
      ),
    );
  }
}

class StoriesScreen extends StatelessWidget {
  const StoriesScreen({super.key});
  @override
  Widget build(BuildContext context) {
    final stories = [
      {"t": "رحمة النبي ﷺ بأمته", "b": "كان النبي ﷺ أرحم الناس بالناس، يبكي شوقاً لرؤيتنا ويدعو لأمته في كل صلاة: اللهم أمتي أمتي."},
      {"t": "صبر النبي ﷺ في الطائف", "b": "رغم أذى أهل الطائف له ﷺ، رفض أن يدعو عليهم وقال: بل أرجو أن يخرج الله من أصلابهم من يعبد الله وحده."},
      {"t": "قصة سيدنا يونس في بطن الحوت", "b": "نجاه الله بفضل التسبيح: لا إله إلا أنت سبحانك إني كنت من الظالمين."},
    ];
    return Scaffold(
      appBar: AppBar(title: const Text("قصص الأنبياء والسيرة")),
      body: ListView.builder(
        padding: const EdgeInsets.all(12),
        itemCount: stories.length,
        itemBuilder: (ctx, i) {
          final stTitle = stories[i]["t"] ?? "";
          final stBody = stories[i]["b"] ?? "";
          return Card(
            margin: const EdgeInsets.only(bottom: 12),
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(stTitle, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Color(0xFF00695C))),
                  const SizedBox(height: 8),
                  Text(stBody, style: const TextStyle(fontSize: 16, height: 1.5)),
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}

class RecitersTab extends StatefulWidget {
  const RecitersTab({super.key});
  @override
  State<RecitersTab> createState() => _RecitersTabState();
}

class _RecitersTabState extends State<RecitersTab> {
  final AudioPlayer _player = AudioPlayer();
  String? nowPlaying; bool playing = false;
  final reciters = [
    {"name": "الشيخ محمد اللحيدان", "srv": "https://mp3quran.net"},
    {"name": "الشيخ ياسر الدوسري", "srv": "https://mp3quran.net"},
    {"name": "الشيخ ماهر المعيقلي", "srv": "https://mp3quran.net"},
    {"name": "الشيخ مشاري العفاسي", "srv": "https://mp3quran.net"},
  ];
  final surahs = [
    {"n": "001", "t": "سورة الفاتحة"}, {"n": "018", "t": "سورة الكهف"},
    {"n": "036", "t": "سورة يس"}, {"n": "055", "t": "سورة الرحمن"}, {"n": "067", "t": "سورة الملك"},
  ];
  @override
  void dispose() { _player.dispose(); super.dispose(); }
  Future<void> _play(String srv, String n, String label) async {
    await _player.stop();
    await _player.play(UrlSource("$srv/$n.mp3"));
    setState(() { nowPlaying = label; playing = true; });
  }
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("تلاوات القراء 🎧")),
      body: Column(
        children: [
          if (nowPlaying != null) Container(
            color: const Color(0xFF004D40), padding: const EdgeInsets.all(12),
            child: Row(children: [
              Expanded(child: Text("يُتلى الآن: $nowPlaying", style: const TextStyle(color: Colors.white))),
              IconButton(icon: Icon(playing ? Icons.pause : Icons.play_arrow, color: Colors.white), onPressed: () async {
                playing ? await _player.pause() : await _player.resume();
                setState(() => playing = !playing);
              })
            ]),
          ),
          Expanded(child: ListView.builder(
            itemCount: reciters.length,
            itemBuilder: (ctx, i) {
              final r = reciters[i];
              return ExpansionTile(
                leading: const Icon(Icons.person, color: Color(0xFF004D40)),
                title: Text(r["name"]!, style: const TextStyle(fontWeight: FontWeight.bold)),
                children: surahs.map((s) => ListTile(
                  leading: const Icon(Icons.play_arrow),
                  title: Text(s["t"]!),
                  onTap: () => _play(r["srv"]!, s["n"]!, '${s["t"]} - ${r['name"]}"),
                )).toList(),
              );
            },
          )),
        ],
      ),
    );
  }
}

class LibraryTab extends StatelessWidget {
  const LibraryTab({super.key});
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("المكتبة الإيمانية 📚")),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          ListTile(title: const Text("30 سنة مهجورة عن النبي ﷺ"), leading: const Icon(Icons.auto_awesome, color: Colors.amber), onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const Directionality(textDirection: TextDirection.rtl, child: SunnahScreen())))),
          ListTile(title: const Text("خاتمة القرآن في رمضان"), leading: const Icon(Icons.check_circle, color: Colors.teal), onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const Directionality(textDirection: TextDirection.rtl, child: QuranPlanScreen())))),
          ListTile(title: const Text("أهمية الصلاة ومكانتها"), leading: const Icon(Icons.favorite, color: Colors.red), onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const Directionality(textDirection: TextDirection.rtl, child: PrayerImportanceScreen())))),
          ListTile(title: const Text("قصص الأنبياء والسيرة النبوية"), leading: const Icon(Icons.history_edu, color: Colors.indigo), onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const Directionality(textDirection: TextDirection.rtl, child: StoriesScreen())))),
        ],
      ),
    );
  }
}

class PrayersTab extends StatefulWidget {
  const PrayersTab({super.key});
  @override
  State<PrayersTab> createState() => _PrayersTabState();
}

class _PrayersTabState extends State<PrayersTab> {
  final done = {"الفجر": false, "الظهر": false, "العصر": false, "المغرب": false, "العشاء": false};
  final times = {"الفجر": "04:45 ص", "الظهر": "12:05 م", "العصر": "03:20 م", "المغرب": "05:55 م", "العشاء": "07:15 م"};
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("مواقيت الصلاة 🕌")),
      body: ListView(children: times.keys.map((p) => CheckboxListTile(title: Text(p), subtitle: Text(times[p]!), value: done[p], onChanged: (v) => setState(() => done[p] = v ?? false))).toList()),
    );
  }
}

class SunnahScreen extends StatefulWidget {
  const SunnahScreen({super.key});
  @override
  State<SunnahScreen> createState() => _SunnahScreenState();
}

class _SunnahScreenState extends State<SunnahScreen> {
  int unlockedDays = 1;
  final sunnahList = List.generate(30, (i) {
    final s = [
      {"t": "السواك عند كل صلاة", "d": "قال ﷺ: لولا أن أشق على أمتي لأمرتهم بالسواك عند كل صلاة."},
      {"t": "التبسم في وجه أخيك", "d": "قال ﷺ: تبسمك في وجه أخيك لك صدقة."},
      {"t": "الشرب جالساً على ثلاث دفعات", "d": "كان النبي ﷺ يتنفس في الشراب ثلاثاً ويقول: إنه أروى وأبرأ وأمرأ."},
    ];
    return i < s.length ? s[i] : {"t": "سنة اليوم ${i + 1}: الاستغفار", "d": "كان النبي ﷺ يستغفر الله ويتوب إليه أكثر من سبعين مرة في اليوم."};
  });
  @override
  void initState() { super.initState(); _calc(); }
  Future<void> _calc() async {
    final prefs = await SharedPreferences.getInstance();
    String? str = prefs.getString("ramadan_start_date");
    DateTime now = DateTime.now();
    if (str == null) { await prefs.setString("ramadan_start_date", now.toIso8601String()); }
    else {
      DateTime st = DateTime.parse(str);
      int diff = now.difference(DateTime(st.year, st.month, st.day)).inDays + 1;
      setState(() => unlockedDays = diff.clamp(1, 30));
    }
  }
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text("السنن المهجورة ($unlockedDays / 30)")),
      body: ListView.builder(
        itemCount: 30,
        itemBuilder: (ctx, i) {
          bool ok = i < unlockedDays;
          final tt = sunnahList[i]["t"] ?? ""; final dd = sunnahList[i]["d"] ?? "";
          return Card(color: ok ? Colors.white : Colors.grey.shade300, child: ListTile(leading: Icon(ok ? Icons.lock_open : Icons.lock), title: Text(ok ? "اليوم ${i + 1}: $tt" : "سنة اليوم ${i + 1} (مغلقة)"), subtitle: Text(ok ? dd : "تُفتح تلقائياً غداً")));
        },
      ),
    );
  }
}

class QuranPlanScreen extends StatefulWidget {
  const QuranPlanScreen({super.key});
  @override
  State<QuranPlanScreen> createState() => _QuranPlanScreenState();
}

class _QuranPlanScreenState extends State<QuranPlanScreen> {
  final done = List.filled(30, false);
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("خاتمة القرآن")),
      body: ListView.builder(itemCount: 30, itemBuilder: (ctx, i) => CheckboxListTile(title: Text("اليوم ${i + 1} - الجزء ${i + 1}"), value: done[i], onChanged: (v) => setState(() => done[i] = v ?? false))),
    );
  }
}

class PrayerImportanceScreen extends StatelessWidget {
  const PrayerImportanceScreen({super.key});
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("أهمية الصلاة")),
      body: const Padding(padding: EdgeInsets.all(16), child: Text("• الصلاة عماد الدين وأول ما يُحاسب عليه العبد يوم القيامة.
• اجعل رمضان بداية المحافظة عليها في وقتها.", style: TextStyle(fontSize: 18, height: 1.6))),
    );
  }
}

class StoriesScreen extends StatelessWidget {
  const StoriesScreen({super.key});
  @override
  Widget build(BuildContext context) {
    final stories = [
      {"t": "رحمة النبي ﷺ بأمته", "b": "كان النبي ﷺ أرحم الناس بالناس، يبكي شوقاً لرؤيتنا ويدعو لأمته في كل صلاة: اللهم أمتي أمتي."},
      {"t": "صبر النبي ﷺ في الطائف", "b": "رغم أذى أهل الطائف له ﷺ، رفض أن يدعو عليهم وقال: بل أرجو أن يخرج الله من أصلابهم من يعبد الله وحده."},
      {"t": "قصة سيدنا يونس في بطن الحوت", "b": "نجاه الله بفضل التسبيح: لا إله إلا أنت سبحانك إني كنت من الظالمين."},
    ];
    return Scaffold(
      appBar: AppBar(title: const Text("قصص الأنبياء والسيرة")),
      body: ListView.builder(
        itemCount: stories.length,
        itemBuilder: (ctx, i) { return Card(margin: const EdgeInsets.all(10), child: ListTile(title: Text(stories[i]["t"]!, style: const TextStyle(fontWeight: FontWeight.bold)), subtitle: Text(stories[i]["b"]!)); },
      ),
    );
  }
}
