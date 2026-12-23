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
      final res = await http.get(Uri.parse('https://alquran.cloud'));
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
        Uri.parse('https://alquran.cloud{widget.number}'),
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
    {'name': 'الشيخ محمد اللحيدان', 'srv': 'https://mp3quran.net'},
    {'name': 'الشيخ ياسر الدوسري', 'srv': 'https://mp3quran.net'},
    {'name': 'الشيخ ماهر المعيقلي', 'srv': 'https://mp3quran.net'},
    {'name': 'الشيخ مشاري العفاسي', 'srv': 'https://mp3quran.net'},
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
