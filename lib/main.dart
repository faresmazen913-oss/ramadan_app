import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:http/http.dart' as http;
import 'package:audioplayers/audioplayers.dart';

void main() => runApp(const RamadanApp());

class RamadanApp extends StatelessWidget {
  const RamadanApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'رفيق رمضان',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF004D40)),
        useMaterial3: true,
        scaffoldBackgroundColor: const Color(0xFFF3F6F5),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFF004D40),
          foregroundColor: Colors.white,
          centerTitle: true,
        ),
      ),
      home: const Directionality(
        textDirection: TextDirection.rtl,
        child: MainNavScreen(),
      ),
    );
  }
}

class MainNavScreen extends StatefulWidget {
  const MainNavScreen({super.key});

  @override
  State<MainNavScreen> createState() => _MainNavScreenState();
}

class _MainNavScreenState extends State<MainNavScreen> {
  int _idx = 0;
  final List<Widget> _pages = const [
    HomeTab(),
    QuranTab(),
    RecitersTab(),
    LibraryTab(),
    PrayersTab(),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: _pages[_idx],
      bottomNavigationBar: NavigationBar(
        selectedIndex: _idx,
        onDestinationSelected: (i) => setState(() => _idx = i),
        destinations: const [
          NavigationDestination(icon: Icon(Icons.home), label: 'الرئيسية'),
          NavigationDestination(icon: Icon(Icons.menu_book), label: 'المصحف'),
          NavigationDestination(icon: Icon(Icons.headphones), label: 'القراء'),
          NavigationDestination(icon: Icon(Icons.auto_awesome), label: 'المكتبة'),
          NavigationDestination(icon: Icon(Icons.access_time), label: 'المواقيت'),
        ],
      ),
    );
  }
}

class HomeTab extends StatelessWidget {
  const HomeTab({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('رفيق رمضان 🌙')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Container(
            padding: const EdgeInsets.all(20),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [Color(0xFF004D40), Color(0xFF00796B)],
              ),
              borderRadius: BorderRadius.circular(18),
            ),
            child: const Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  '✨ آية اليوم',
                  style: TextStyle(
                    color: Colors.amber,
                    fontWeight: FontWeight.bold,
                    fontSize: 16,
                  ),
                ),
                SizedBox(height: 10),
                Text(
                  '﴿ وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ ﴾',
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 20,
                    height: 1.6,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                SizedBox(height: 6),
                Text(
                  'سورة البقرة - آية 186',
                  style: TextStyle(color: Colors.white70),
                ),
              ],
            ),
          ),
          const SizedBox(height: 16),
          Card(
            child: ListTile(
              leading: const Icon(Icons.star, color: Colors.amber),
              title: const Text(
                '30 سنة مهجورة عن النبي ﷺ',
                style: TextStyle(fontWeight: FontWeight.bold),
              ),
              subtitle: const Text('افتح سنة اليوم وتابع رحلتك في رمضان'),
              onTap: () => Navigator.push(
                context,
                MaterialPageRoute(
                  builder: (_) => const Directionality(
                    textDirection: TextDirection.rtl,
                    child: SunnahScreen(),
                  ),
                ),
              ),
            ),
          ),
          Card(
            child: ListTile(
              leading: const Icon(Icons.history_edu, color: Colors.indigo),
              title: const Text(
                'قصص الأنبياء والسيرة النبوية',
                style: TextStyle(fontWeight: FontWeight.bold),
              ),
              subtitle: const Text('مواقف مؤثرة من حياة سيدنا محمد ﷺ'),
              onTap: () => Navigator.push(
                context,
                MaterialPageRoute(
                  builder: (_) => const Directionality(
                    textDirection: TextDirection.rtl,
                    child: StoriesScreen(),
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class QuranTab extends StatefulWidget {
  const QuranTab({super.key});

  @override
  State<QuranTab> createState() => _QuranTabState();
}

class _QuranTabState extends State<QuranTab> {
  List surahs = [];
  bool loading = true;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final res = await http.get(Uri.parse('https://api.alquran.cloud/v1/surah'));
      if (res.statusCode == 200) {
        setState(() {
          surahs = jsonDecode(res.body)['data'];
          loading = false;
        });
      }
    } catch (_) {
      setState(() => loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('المصحف الشريف 📖')),
      body: loading
          ? const Center(child: CircularProgressIndicator())
          : ListView.builder(
              itemCount: surahs.length,
              itemBuilder: (ctx, i) {
                final s = surahs[i];
                return ListTile(
                  leading: CircleAvatar(
                    backgroundColor: const Color(0xFF004D40),
                    foregroundColor: Colors.white,
                    child: Text('${s['number']}'),
                  ),
                  title: Text(
                    '${s['name']}',
                    style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 18),
                  ),
                  subtitle: Text('عدد الآيات: ${s['numberOfAyahs']}'),
                  onTap: () => Navigator.push(
                    ctx,
                    MaterialPageRoute(
                      builder: (_) => Directionality(
                        textDirection: TextDirection.rtl,
                        child: SurahReadScreen(
                          number: s['number'],
                          name: s['name'],
                        ),
                      ),
                    ),
                  ),
                );
              },
            ),
    );
  }
}

class SurahReadScreen extends StatefulWidget {
  final int number;
  final String name;
  const SurahReadScreen({super.key, required this.number, required this.name});

  @override
  State<SurahReadScreen> createState() => _SurahReadScreenState();
}

class _SurahReadScreenState extends State<SurahReadScreen> {
  String txt = '';
  bool loading = true;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final res = await http.get(
        Uri.parse('https://api.alquran.cloud/v1/surah/${widget.number}'),
      );
      if (res.statusCode == 200) {
        final list = jsonDecode(res.body)['data']['ayahs'] as List;
        setState(() {
          txt = list.map((a) => '${a['text']} ﴿${a['numberInSurah']}﴾').join(' ');
          loading = false;
        });
      }
    } catch (_) {
      setState(() => loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(widget.name)),
      body: loading
          ? const Center(child: CircularProgressIndicator())
          : SingleChildScrollView(
              padding: const EdgeInsets.all(20),
              child: Text(
                txt,
                textAlign: TextAlign.justify,
                style: const TextStyle(fontSize: 22, height: 1.9),
              ),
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
  String? nowPlaying;
  bool playing = false;

  final List<Map<String, String>> reciters = [
    {'name': 'الشيخ محمد اللحيدان', 'srv': 'https://server8.mp3quran.net/lhdan'},
    {'name': 'الشيخ ياسر الدوسري', 'srv': 'https://server11.mp3quran.net/yasser'},
    {'name': 'الشيخ ماهر المعيقلي', 'srv': 'https://server12.mp3quran.net/maher'},
    {'name': 'الشيخ مشاري العفاسي', 'srv': 'https://server8.mp3quran.net/afs'},
  ];

  final List<Map<String, String>> surahs = [
    {'n': '001', 't': 'سورة الفاتحة'},
    {'n': '018', 't': 'سورة الكهف'},
    {'n': '036', 't': 'سورة يس'},
    {'n': '055', 't': 'سورة الرحمن'},
    {'n': '067', 't': 'سورة الملك'},
  ];

  @override
  void dispose() {
    _player.dispose();
    super.dispose();
  }

  Future<void> _play(String srv, String n, String label) async {
    await _player.stop();
    await _player.play(UrlSource('$srv/$n.mp3'));
    setState(() {
      nowPlaying = label;
      playing = true;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('تلاوات القراء 🎧')),
      body: Column(
        children: [
          if (nowPlaying != null)
            Container(
              color: const Color(0xFF004D40),
              padding: const EdgeInsets.all(12),
              child: Row(
                children: [
                  Expanded(
                    child: Text(
                      'يُتلى الآن: $nowPlaying',
                      style: const TextStyle(color: Colors.white),
                    ),
                  ),
                  IconButton(
                    icon: Icon(
                      playing ? Icons.pause : Icons.play_arrow,
                      color: Colors.white,
                    ),
                    onPressed: () async {
                      playing ? await _player.pause() : await _player.resume();
                      setState(() => playing = !playing);
                    },
                  )
                ],
              ),
            ),
          Expanded(
            child: ListView.builder(
              itemCount: reciters.length,
              itemBuilder: (ctx, i) {
                final r = reciters[i];
                return ExpansionTile(
                  leading: const Icon(Icons.person, color: Color(0xFF004D40)),
                  title: Text(
                    r['name'] ?? '',
                    style: const TextStyle(fontWeight: FontWeight.bold),
                  ),
                  children: surahs
                      .map(
                        (s) => ListTile(
                          leading: const Icon(Icons.play_arrow),
                          title: Text(s['t'] ?? ''),
                          onTap: () => _play(
                            r['srv'] ?? '',
                            s['n'] ?? '',
                            '${s['t']} - ${r['name']}',
                          ),
                        ),
                      )
                      .toList(),
                );
              },
            ),
          ),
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
      appBar: AppBar(title: const Text('المكتبة الإيمانية 📚')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          ListTile(
            title: const Text('30 سنة مهجورة عن النبي ﷺ'),
            leading: const Icon(Icons.auto_awesome, color: Colors.amber),
            onTap: () => Navigator.push(
              context,
              MaterialPageRoute(
                builder: (_) => const Directionality(
                  textDirection: TextDirection.rtl,
                  child: SunnahScreen(),
                ),
              ),
            ),
          ),
          ListTile(
            title: const Text('خاتمة القرآن في رمضان'),
            leading: const Icon(Icons.check_circle, color: Colors.teal),
            onTap: () => Navigator.push(
              context,
              MaterialPageRoute(
                builder: (_) => const Directionality(
                  textDirection: TextDirection.rtl,
                  child: QuranPlanScreen(),
                ),
              ),
            ),
          ),
          ListTile(
            title: const Text('أهمية الصلاة ومكانتها'),
            leading: const Icon(Icons.favorite, color: Colors.red),
            onTap: () => Navigator.push(
              context,
              MaterialPageRoute(
                builder: (_) => const Directionality(
                  textDirection: TextDirection.rtl,
                  child: PrayerImportanceScreen(),
                ),
              ),
            ),
          ),
          ListTile(
            title: const Text('قصص الأنبياء والسيرة النبوية'),
            leading: const Icon(Icons.history_edu, color: Colors.indigo),
            onTap: () => Navigator.push(
              context,
              MaterialPageRoute(
                builder: (_) => const Directionality(
                  textDirection: TextDirection.rtl,
                  child: StoriesScreen(),
                ),
              ),
            ),
          ),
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
  final Map<String, bool> done = {
    'الفجر': false,
    'الظهر': false,
    'العصر': false,
    'المغرب': false,
    'العشاء': false,
  };
  final Map<String, String> times = {
    'الفجر': '04:45 ص',
    'الظهر': '12:05 م',
    'العصر': '03:20 م',
    'المغرب': '05:55 م',
    'العشاء': '07:15 م',
  };

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('مواقيت الصلاة 🕌')),
      body: ListView(
        children: times.keys
            .map(
              (p) => CheckboxListTile(
                title: Text(p),
                subtitle: Text(times[p] ?? ''),
                value: done[p],
                onChanged: (v) => setState(() => done[p] = v ?? false),
              ),
            )
            .toList(),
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
      {'t': 'السواك عند كل صلاة', 'd': 'قال ﷺ: لولا أن أشق على أمتي لأمرتهم بالسواك عند كل صلاة.'},
      {'t': 'التبسم في وجه أخيك', 'd': 'قال ﷺ: تبسمك في وجه أخيك لك صدقة.'},
      {'t': 'الشرب جالساً على ثلاث دفعات', 'd': 'كان النبي ﷺ يتنفس في الشراب ثلاثاً ويقول: إنه أروى وأبرأ وأمرأ.'},
    ];
    return i < s.length
        ? s[i]
        : {'t': 'سنة اليوم ${i + 1}: الاستغفار', 'd': 'كان النبي ﷺ يستغفر الله ويتوب إليه أكثر من سبعين مرة في اليوم.'};
  });

  @override
  void initState() {
    super.initState();
    _calc();
  }

  Future<void> _calc() async {
    final prefs = await SharedPreferences.getInstance();
    String? str = prefs.getString('ramadan_start_date');
    DateTime now = DateTime.now();
    if (str == null) {
      await prefs.setString('ramadan_start_date', now.toIso8601String());
    } else {
      DateTime st = DateTime.parse(str);
      int diff = now.difference(DateTime(st.year, st.month, st.day)).inDays + 1;
      setState(() => unlockedDays = diff.clamp(1, 30));
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('السنن المهجورة ($unlockedDays / 30)')),
      body: ListView.builder(
        itemCount: 30,
        itemBuilder: (ctx, i) {
          bool ok = i < unlockedDays;
          final tt = sunnahList[i]['t'] ?? '';
          final dd = sunnahList[i]['d'] ?? '';
          return Card(
            color: ok ? Colors.white : Colors.grey.shade300,
            child: ListTile(
              leading: Icon(ok ? Icons.lock_open : Icons.lock),
              title: Text(ok ? 'اليوم ${i + 1}: $tt' : 'سنة اليوم ${i + 1} (مغلقة)'),
              subtitle: Text(ok ? dd : 'تُفتح تلقائياً غداً'),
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
  final List<bool> done = List.filled(30, false);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('خاتمة القرآن')),
      body: ListView.builder(
        itemCount: 30,
        itemBuilder: (ctx, i) => CheckboxListTile(
          title: Text('اليوم ${i + 1} - الجزء ${i + 1}'),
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
      appBar: AppBar(title: const Text('أهمية الصلاة')),
      body: const Padding(
        padding: EdgeInsets.all(16),
        child: Text(
          '• الصلاة عماد الدين وأول ما يُحاسب عليه العبد يوم القيامة.\n\n• اجعل رمضان بداية المحافظة عليها في وقتها.',
          style: TextStyle(fontSize: 18, height: 1.6),
        ),
      ),
    );
  }
}

class StoriesScreen extends StatelessWidget {
  const StoriesScreen({super.key});

  @override
