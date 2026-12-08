/**
 * @typedef {{ jp: string, reading: string, zh: string, voice: string, audio: string, ruby?: string, source?: string, referenceUrl?: string }} Line
 * @typedef {{ pattern: string, note: string, study?: import("./anime-grammar-study.mjs").GrammarStudy, examples: Line[], jlpt?: string[], referenceUrl?: string, referenceUrls?: string[], quoteExamples?: { quote: Quote, referenceUrl: string }[] }} GrammarPoint
 * @typedef {{ word: string, reading: string, pronunciation?: string, zh: string, voice: string, audio: string, ruby?: string, note?: string, referenceUrl?: string, referenceNote?: string }} VocabItem
 * @typedef {Line & { source: string, note: string, id?: string, referenceUrl?: string, referenceNote?: string }} Quote
 * @typedef {{ q: string, a: string }} PracticeItem
 * @typedef {{
 *   id: string,
 *   title: string,
 *   audioReady?: boolean, // 只有「文字寫好、音檔還沒合成」的課程才標 false；標了畫面不放播放器，聽寫與跟讀也略過這課
 *   vocab: VocabItem[],
 *   grammar: GrammarPoint[],
 *   dialogue: Line[],
 *   quotes?: Quote[],
 *   practice: PracticeItem[],
 *   training?: import('../lib/anime-training.mjs').AnimeTraining,
 *   scene?: import('../lib/scene-listening.mjs').ListeningScene,
 *   references?: { title: string, url: string, note: string }[],
 * }} Lesson
 * @typedef {{ id: string, title: string, lessons: Lesson[] }} Stage
 */

import day3 from './days/day03.mjs';
import day4 from './days/day04.mjs';
import day5 from './days/day05.mjs';
import day6 from './days/day06.mjs';
import day7 from './days/day07.mjs';
import day8 from './days/day08.mjs';
import day9 from './days/day09.mjs';
import day10 from './days/day10.mjs';
import day11 from './days/day11.mjs';
import day12 from './days/day12.mjs';
import day13 from './days/day13.mjs';
import day14 from './days/day14.mjs';
import day15 from './days/day15.mjs';
import day16 from './days/day16.mjs';
import day17 from './days/day17.mjs';
import day18 from './days/day18.mjs';
import day19 from './days/day19.mjs';
import day20 from './days/day20.mjs';
import day21 from './days/day21.mjs';
import day22 from './days/day22.mjs';
import day23 from './days/day23.mjs';
import day24 from './days/day24.mjs';
import day25 from './days/day25.mjs';
import day26 from './days/day26.mjs';
import day27 from './days/day27.mjs';
import day28 from './days/day28.mjs';
import day29 from './days/day29.mjs';
import day30 from './days/day30.mjs';
import day31 from './days/day31.mjs';
import day32 from './days/day32.mjs';
import day33 from './days/day33.mjs';
import day34 from './days/day34.mjs';
import day35 from './days/day35.mjs';
import day36 from './days/day36.mjs';
import day37 from './days/day37.mjs';
import day38 from './days/day38.mjs';
import day39 from './days/day39.mjs';
import day40 from './days/day40.mjs';
import day41 from './days/day41.mjs';
import day42 from './days/day42.mjs';
import day43 from './days/day43.mjs';
import day44 from './days/day44.mjs';
import day45 from './days/day45.mjs';
import day46 from './days/day46.mjs';
import day47 from './days/day47.mjs';
import day48 from './days/day48.mjs';
import day49 from './days/day49.mjs';
import day50 from './days/day50.mjs';
import day51 from './days/day51.mjs';
import day52 from './days/day52.mjs';
import day53 from './days/day53.mjs';
import day54 from './days/day54.mjs';
import day55 from './days/day55.mjs';
import day56 from './days/day56.mjs';
import day57 from './days/day57.mjs';
import day58 from './days/day58.mjs';
import day59 from './days/day59.mjs';
import day60 from './days/day60.mjs';
import day61 from './days/day61.mjs';
import day62 from './days/day62.mjs';
import day63 from './days/day63.mjs';
import day64 from './days/day64.mjs';
import day65 from './days/day65.mjs';
import day66 from './days/day66.mjs';
import day67 from './days/day67.mjs';
import day68 from './days/day68.mjs';
import day69 from './days/day69.mjs';
import day70 from './days/day70.mjs';
import day71 from './days/day71.mjs';
import day72 from './days/day72.mjs';
import day73 from './days/day73.mjs';
import day74 from './days/day74.mjs';
import day75 from './days/day75.mjs';
import day76 from './days/day76.mjs';
import day77 from './days/day77.mjs';
import day78 from './days/day78.mjs';
import day79 from './days/day79.mjs';
import day80 from './days/day80.mjs';
import day81 from './days/day81.mjs';
import day82 from './days/day82.mjs';
import day83 from './days/day83.mjs';
import day84 from './days/day84.mjs';
import day85 from './days/day85.mjs';
import day86 from './days/day86.mjs';
import day87 from './days/day87.mjs';
import day88 from './days/day88.mjs';
import day89 from './days/day89.mjs';
import day90 from './days/day90.mjs';
import day91 from './days/day91.mjs';
import day92 from './days/day92.mjs';
import day93 from './days/day93.mjs';
import day94 from './days/day94.mjs';
import day95 from './days/day95.mjs';
import day96 from './days/day96.mjs';
import day97 from './days/day97.mjs';
import day98 from './days/day98.mjs';
import day99 from './days/day99.mjs';
import day100 from './days/day100.mjs';
import day101 from './days/day101.mjs';
import day102 from './days/day102.mjs';
import day103 from './days/day103.mjs';
import day104 from './days/day104.mjs';
import day105 from './days/day105.mjs';
import day106 from './days/day106.mjs';
import day107 from './days/day107.mjs';
import day108 from './days/day108.mjs';
import day109 from './days/day109.mjs';
import day110 from './days/day110.mjs';
import day111 from './days/day111.mjs';
import day112 from './days/day112.mjs';
import day113 from './days/day113.mjs';
import day114 from './days/day114.mjs';
import day115 from './days/day115.mjs';
import day116 from './days/day116.mjs';
import day117 from './days/day117.mjs';
import day118 from './days/day118.mjs';
import day119 from './days/day119.mjs';
import day120 from './days/day120.mjs';
import day121 from './days/day121.mjs';
import day122 from './days/day122.mjs';
import day123 from './days/day123.mjs';
import day124 from './days/day124.mjs';
import day125 from './days/day125.mjs';
import day126 from './days/day126.mjs';
import day127 from './days/day127.mjs';
import day128 from './days/day128.mjs';
import day129 from './days/day129.mjs';
import day130 from './days/day130.mjs';
import day131 from './days/day131.mjs';
import day132 from './days/day132.mjs';
import day133 from './days/day133.mjs';
import day134 from './days/day134.mjs';
import day135 from './days/day135.mjs';
import day136 from './days/day136.mjs';
import day137 from './days/day137.mjs';
import day138 from './days/day138.mjs';
import day139 from './days/day139.mjs';
import day140 from './days/day140.mjs';
import day141 from './days/day141.mjs';
import day142 from './days/day142.mjs';
import day143 from './days/day143.mjs';
import day144 from './days/day144.mjs';
import day145 from './days/day145.mjs';
import day146 from './days/day146.mjs';
import day147 from './days/day147.mjs';
import day148 from './days/day148.mjs';
import day149 from './days/day149.mjs';
import day150 from './days/day150.mjs';
import day151 from './days/day151.mjs';
import day152 from './days/day152.mjs';
import day153 from './days/day153.mjs';
import day154 from './days/day154.mjs';
import day155 from './days/day155.mjs';
import day156 from './days/day156.mjs';
import day157 from './days/day157.mjs';
import day158 from './days/day158.mjs';
import day159 from './days/day159.mjs';
import day160 from './days/day160.mjs';
import day161 from './days/day161.mjs';
import day162 from './days/day162.mjs';
import day163 from './days/day163.mjs';
import day164 from './days/day164.mjs';
import day165 from './days/day165.mjs';
import day166 from './days/day166.mjs';
import day167 from './days/day167.mjs';
import day168 from './days/day168.mjs';
import day169 from './days/day169.mjs';
import day170 from './days/day170.mjs';
import day171 from './days/day171.mjs';
import day172 from './days/day172.mjs';
import day173 from './days/day173.mjs';
import day174 from './days/day174.mjs';
import day175 from './days/day175.mjs';
import day176 from './days/day176.mjs';
import day177 from './days/day177.mjs';
import day178 from './days/day178.mjs';
import day179 from './days/day179.mjs';
import day180 from './days/day180.mjs';
import day181 from './days/day181.mjs';
import day182 from './days/day182.mjs';
import day183 from './days/day183.mjs';
import day184 from './days/day184.mjs';
import day185 from './days/day185.mjs';
import day186 from './days/day186.mjs';
import day187 from './days/day187.mjs';
import day188 from './days/day188.mjs';
import day189 from './days/day189.mjs';
import day190 from './days/day190.mjs';
import day191 from './days/day191.mjs';
import day192 from './days/day192.mjs';
import day193 from './days/day193.mjs';
import day194 from './days/day194.mjs';
import day195 from './days/day195.mjs';
import day196 from './days/day196.mjs';
import day197 from './days/day197.mjs';
import day198 from './days/day198.mjs';
import day199 from './days/day199.mjs';
import day200 from './days/day200.mjs';
import day201 from './days/day201.mjs';
import day202 from './days/day202.mjs';
import day203 from './days/day203.mjs';
import day204 from './days/day204.mjs';
import day205 from './days/day205.mjs';
import { buildAnimeLessons } from './anime-training.mjs';
import { expandedAnimeQuotes } from './anime-quotes-expansion.mjs';
import { animeQuotes100 } from './anime-quotes-100.mjs';

// 不含開頭斜線：由畫面端接上 Vite 的 BASE_URL，才能在 GitHub Pages 子路徑下正確解析。
const AUDIO_BASE = 'audio/stage-0/day1';

/** @type {Lesson} */
const day1 = {
  id: 'stage0-day1',
  title: '第 1 天：五十音自我檢查 + です／は／も',
  vocab: [
    { word: '私', reading: 'わたし', zh: '我', voice: 'zundamon', audio: `${AUDIO_BASE}/vocab-watashi.mp3` },
    { word: 'あなた', reading: 'あなた', zh: '你', voice: 'tsumugi', audio: `${AUDIO_BASE}/vocab-anata.mp3` },
    { word: '〜さん', reading: '〜さん', zh: '～先生／小姐（敬稱）', voice: 'hau', audio: `${AUDIO_BASE}/vocab-san.mp3` },
    { word: '学生', reading: 'がくせい', zh: '學生', voice: 'sayo', audio: `${AUDIO_BASE}/vocab-gakusei.mp3` },
    { word: '先生', reading: 'せんせい', zh: '老師', voice: 'miko', audio: `${AUDIO_BASE}/vocab-sensei.mp3` },
    { word: '会社員', reading: 'かいしゃいん', zh: '公司職員', voice: 'nana', audio: `${AUDIO_BASE}/vocab-kaishain.mp3` },
    { word: '何人', reading: 'なにじん', zh: '哪國人（なにじん；問「幾個人」時讀なんにん）', voice: 'neko-vy', audio: `${AUDIO_BASE}/vocab-nanijin.mp3` },
    { word: '名前', reading: 'なまえ', zh: '名字', voice: 'chuugoku-usagi', audio: `${AUDIO_BASE}/vocab-namae.mp3` },
    { word: '国', reading: 'くに', zh: '國家', voice: 'zunko', audio: `${AUDIO_BASE}/vocab-kuni.mp3` },
  ],
  grammar: [
    {
      pattern: 'A は B です',
      jlpt: ['wa', 'desu'],
      note: 'A 是 B。です 是禮貌的斷定語氣，句尾語調平穩下降。',
      examples: [
        { jp: '私は学生です。', reading: 'わたしは がくせいです。', zh: '我是學生。', voice: 'zundamon', audio: `${AUDIO_BASE}/gram-1-1.mp3` },
        { jp: '田中さんは先生です。', reading: 'たなかさんは せんせいです。', zh: '田中先生是老師。', voice: 'zundamon', audio: `${AUDIO_BASE}/gram-1-2.mp3` },
      ],
    },
    {
      pattern: 'A は B ですか',
      jlpt: ['ka-question'],
      note: '疑問句，句尾加か、語調上揚，不用加「？」也成立。',
      examples: [
        { jp: 'あなたは会社員ですか。', reading: 'あなたは かいしゃいんですか。', zh: '你是公司職員嗎？', voice: 'zundamon', audio: `${AUDIO_BASE}/gram-2-1.mp3` },
        { jp: '田中さんは先生ですか。', reading: 'たなかさんは せんせいですか。', zh: '田中先生是老師嗎？', voice: 'zundamon', audio: `${AUDIO_BASE}/gram-2-2.mp3` },
      ],
    },
    {
      pattern: 'A は B では ありません',
      jlpt: ['de-wa-arimasen-ja-nai'],
      note: '否定句。口語常說成「じゃ ありません」，兩者意思一樣。',
      examples: [
        { jp: '私は先生ではありません。', reading: 'わたしは せんせいでは ありません。', zh: '我不是老師。', voice: 'zundamon', audio: `${AUDIO_BASE}/gram-3-1.mp3` },
        { jp: 'あなたは学生ではありません。', reading: 'あなたは がくせいでは ありません。', zh: '你不是學生。', voice: 'zundamon', audio: `${AUDIO_BASE}/gram-3-2.mp3` },
      ],
    },
    {
      pattern: 'A も B です',
      jlpt: ['mo'],
      note: '「也」的意思，替換掉は，提示前面已經講過同類的事。',
      examples: [
        { jp: '田中さんも学生です。', reading: 'たなかさんも がくせいです。', zh: '田中先生也是學生。', voice: 'zundamon', audio: `${AUDIO_BASE}/gram-4-1.mp3` },
        { jp: '私も会社員です。', reading: 'わたしも かいしゃいんです。', zh: '我也是公司職員。', voice: 'zundamon', audio: `${AUDIO_BASE}/gram-4-2.mp3` },
      ],
    },
  ],
  dialogue: [
    { jp: 'はじめまして。私ははうです。', reading: 'はじめまして。わたしは はうです。', zh: '初次見面，我是「はう」。', voice: 'hau', audio: `${AUDIO_BASE}/dlg-1.mp3` },
    { jp: 'はじめまして。私はミコです。', reading: 'はじめまして。わたしは ミコです。', zh: '初次見面，我是「ミコ」。', voice: 'miko', audio: `${AUDIO_BASE}/dlg-2.mp3` },
    { jp: 'ミコさんは学生ですか。', reading: 'ミコさんは がくせいですか。', zh: 'ミコ小姐是學生嗎？', voice: 'hau', audio: `${AUDIO_BASE}/dlg-3.mp3` },
    { jp: 'はい、学生です。はうさんも学生ですか。', reading: 'はい、がくせいです。はうさんも がくせいですか。', zh: '是的，是學生。はう小姐也是學生嗎？', voice: 'miko', audio: `${AUDIO_BASE}/dlg-4.mp3` },
    { jp: 'はい、私も学生です。どうぞよろしく。', reading: 'はい、わたしも がくせいです。どうぞ よろしく。', zh: '是的，我也是學生。請多指教。', voice: 'hau', audio: `${AUDIO_BASE}/dlg-5.mp3` },
    { jp: 'どうぞよろしく。', reading: 'どうぞ よろしく。', zh: '請多指教。', voice: 'miko', audio: `${AUDIO_BASE}/dlg-6.mp3` },
  ],
  practice: [
    { q: '「私は学生です。」を否定文にしてください。', a: '私は学生ではありません。' },
    { q: '填入助詞：田中さん___先生です。', a: 'は' },
    { q: '填入助詞：私は学生です。あなた___学生です。（表示「也」）', a: 'も' },
    { q: '「你是公司職員嗎？」用日文怎麼說？', a: 'あなたは会社員ですか。' },
    { q: '對話中，ミコ是學生嗎？她怎麼回答的？', a: '是學生。她說「はい、学生です。」' },
  ],
};

// 主題對應《大家的日本語》第一冊第 2 課（指示詞、の）；單字、例句與對話都是自行撰寫，不是教科書內容。
const DAY2_AUDIO = 'audio/stage-0/day2';

/** @type {Lesson} */
const day2 = {
  id: 'stage0-day2',
  title: '第 2 天：これ／それ／あれ + の',
  vocab: [
    { word: 'これ', reading: 'これ', zh: '這個（離說話者近）', voice: 'zundamon', audio: `${DAY2_AUDIO}/vocab-kore.mp3` },
    { word: 'それ', reading: 'それ', zh: '那個（離聽話者近）', voice: 'tsumugi', audio: `${DAY2_AUDIO}/vocab-sore.mp3` },
    { word: 'あれ', reading: 'あれ', zh: '那個（離兩人都遠）', voice: 'hau', audio: `${DAY2_AUDIO}/vocab-are.mp3` },
    { word: 'この', reading: 'この', zh: '這〜（後面一定要接名詞）', voice: 'sayo', audio: `${DAY2_AUDIO}/vocab-kono.mp3` },
    { word: 'その', reading: 'その', zh: '那〜（離聽話者近）', voice: 'miko', audio: `${DAY2_AUDIO}/vocab-sono.mp3` },
    { word: 'あの', reading: 'あの', zh: '那〜（離兩人都遠）', voice: 'nana', audio: `${DAY2_AUDIO}/vocab-ano.mp3` },
    { word: '何', reading: 'なに', zh: '什麼（單獨讀なに；在「何ですか」中讀なん）', voice: 'neko-vy', audio: `${DAY2_AUDIO}/vocab-nan.mp3` },
    { word: '本', reading: 'ほん', zh: '書', voice: 'chuugoku-usagi', audio: `${DAY2_AUDIO}/vocab-hon.mp3` },
    { word: '辞書', reading: 'じしょ', zh: '字典', voice: 'zunko', audio: `${DAY2_AUDIO}/vocab-jisho.mp3` },
    { word: '雑誌', reading: 'ざっし', zh: '雜誌', voice: 'zundamon', audio: `${DAY2_AUDIO}/vocab-zasshi.mp3` },
    { word: '新聞', reading: 'しんぶん', zh: '報紙', voice: 'tsumugi', audio: `${DAY2_AUDIO}/vocab-shinbun.mp3` },
    { word: 'ノート', reading: 'ノート', zh: '筆記本', voice: 'hau', audio: `${DAY2_AUDIO}/vocab-nooto.mp3` },
    { word: '鉛筆', reading: 'えんぴつ', zh: '鉛筆', voice: 'sayo', audio: `${DAY2_AUDIO}/vocab-enpitsu.mp3` },
    { word: 'ボールペン', reading: 'ボールペン', zh: '原子筆', voice: 'miko', audio: `${DAY2_AUDIO}/vocab-boorupen.mp3` },
    { word: '時計', reading: 'とけい', zh: '鐘、錶', voice: 'nana', audio: `${DAY2_AUDIO}/vocab-tokei.mp3` },
    { word: '傘', reading: 'かさ', zh: '雨傘', voice: 'neko-vy', audio: `${DAY2_AUDIO}/vocab-kasa.mp3` },
    { word: 'かばん', reading: 'かばん', zh: '包包', voice: 'chuugoku-usagi', audio: `${DAY2_AUDIO}/vocab-kaban.mp3` },
    { word: 'テレビ', reading: 'テレビ', zh: '電視', voice: 'zunko', audio: `${DAY2_AUDIO}/vocab-terebi.mp3` },
    { word: 'ラジオ', reading: 'ラジオ', zh: '收音機', voice: 'zundamon', audio: `${DAY2_AUDIO}/vocab-rajio.mp3` },
    { word: 'カメラ', reading: 'カメラ', zh: '相機', voice: 'tsumugi', audio: `${DAY2_AUDIO}/vocab-kamera.mp3` },
    { word: '自動車', reading: 'じどうしゃ', zh: '汽車', voice: 'hau', audio: `${DAY2_AUDIO}/vocab-jidousha.mp3` },
    { word: '机', reading: 'つくえ', zh: '桌子', voice: 'sayo', audio: `${DAY2_AUDIO}/vocab-tsukue.mp3` },
    { word: 'コーヒー', reading: 'コーヒー', zh: '咖啡', voice: 'miko', audio: `${DAY2_AUDIO}/vocab-koohii.mp3` },
    { word: 'お土産', reading: 'おみやげ', zh: '伴手禮、紀念品', voice: 'nana', audio: `${DAY2_AUDIO}/vocab-omiyage.mp3` },
    { word: '英語', reading: 'えいご', zh: '英語', voice: 'neko-vy', audio: `${DAY2_AUDIO}/vocab-eigo.mp3` },
    { word: '日本', reading: 'にほん', zh: '日本', voice: 'chuugoku-usagi', audio: `${DAY2_AUDIO}/vocab-nihon.mp3` },
    { word: '日本語', reading: 'にほんご', zh: '日語', voice: 'zunko', audio: `${DAY2_AUDIO}/vocab-nihongo.mp3` },
    { word: '人', reading: 'ひと', zh: '人', voice: 'zundamon', audio: `${DAY2_AUDIO}/vocab-hito.mp3` },
    { word: 'どうぞ', reading: 'どうぞ', zh: '請（遞東西給對方時說）', voice: 'tsumugi', audio: `${DAY2_AUDIO}/vocab-douzo.mp3` },
    { word: 'どうも', reading: 'どうも', zh: '謝謝（隨性的說法）', voice: 'hau', audio: `${DAY2_AUDIO}/vocab-doumo.mp3` },
  ],
  grammar: [
    {
      pattern: 'これ／それ／あれ は N です',
      note: '三個「指示代名詞」，依東西離誰近來選：これ＝離說話者近，それ＝離聽話者近，あれ＝離兩個人都遠。它們自己就是名詞，可以直接當主詞；後面不能直接接名詞（要接名詞用「この／その／あの」）。',
      jlpt: ['kore-sore-are-dore'],
      examples: [
        { jp: 'これは辞書です。', reading: 'これは じしょです。', zh: '這是字典。', voice: 'zundamon', audio: `${DAY2_AUDIO}/gram-1-1.mp3` },
        { jp: 'あれは自動車です。', reading: 'あれは じどうしゃです。', zh: '那（遠處的）是汽車。', voice: 'zundamon', audio: `${DAY2_AUDIO}/gram-1-2.mp3` },
      ],
    },
    {
      pattern: 'この／その／あの N は 〜です',
      note: '「この＋名詞」是「這個〜」，遠近的分法和これ／それ／あれ相同。和これ不同：この後面一定要接名詞，單獨說「この」是不完整的。',
      jlpt: ['kono-sono-ano-dono'],
      examples: [
        { jp: 'このコーヒーはお土産です。', reading: 'この コーヒーは おみやげです。', zh: '這個咖啡是伴手禮。', voice: 'zundamon', audio: `${DAY2_AUDIO}/gram-2-1.mp3` },
        { jp: 'あの人は先生です。', reading: 'あの ひとは せんせいです。', zh: '那個人是老師。', voice: 'zundamon', audio: `${DAY2_AUDIO}/gram-2-2.mp3` },
      ],
    },
    {
      pattern: 'A は 何ですか',
      note: '問「是什麼東西」。「何」在「です」前面唸「なん」；回答時，把「何」的位置換成答案就行。',
      jlpt: ['ka-question'],
      examples: [
        { jp: 'これは何ですか。', reading: 'これは なんですか。', zh: '這是什麼？', voice: 'zundamon', audio: `${DAY2_AUDIO}/gram-3-1.mp3` },
        { jp: 'あれは何ですか。', reading: 'あれは なんですか。', zh: '那個（遠處的）是什麼？', voice: 'zundamon', audio: `${DAY2_AUDIO}/gram-3-2.mp3` },
      ],
    },
    {
      pattern: 'そうです／そうじゃありません',
      note: '回答「〜ですか」的時候：對就說「はい、そうです」，不對就說「いいえ、そうじゃありません」（「そう」代替剛才問的內容；正式一點可以說「そうではありません」）。「そうですか」則是聽懂之後的附和，「這樣啊」，語調往下。',
      jlpt: ['de-wa-arimasen-ja-nai'],
      examples: [
        { jp: 'はい、そうです。', reading: 'はい、そうです。', zh: '是的，沒錯。', voice: 'zundamon', audio: `${DAY2_AUDIO}/gram-4-1.mp3` },
        { jp: 'いいえ、そうじゃありません。', reading: 'いいえ、そうじゃ ありません。', zh: '不，不是。', voice: 'zundamon', audio: `${DAY2_AUDIO}/gram-4-2.mp3` },
        { jp: 'そうですか。', reading: 'そうですか。', zh: '這樣啊。', voice: 'zundamon', audio: `${DAY2_AUDIO}/gram-4-3.mp3` },
      ],
    },
    {
      pattern: 'A ですか、B ですか',
      note: '選擇疑問句：把兩個選項各接一個「ですか」。回答不用「はい／いいえ」，直接說選到的那一個。',
      jlpt: ['ka-or'],
      examples: [
        { jp: 'これは本ですか、雑誌ですか。', reading: 'これは ほんですか、ざっしですか。', zh: '這是書還是雜誌？', voice: 'zundamon', audio: `${DAY2_AUDIO}/gram-5-1.mp3` },
        { jp: 'あれは時計ですか、カメラですか。', reading: 'あれは とけいですか、カメラですか。', zh: '那個是鐘錶還是相機？', voice: 'zundamon', audio: `${DAY2_AUDIO}/gram-5-2.mp3` },
      ],
    },
    {
      pattern: 'N1 の N2',
      note: '「の」連接兩個名詞，N1 修飾 N2：可以表示所有（私の傘＝我的傘）、所屬，或內容、種類（日本語の辞書＝日語的字典）。',
      jlpt: ['no'],
      examples: [
        { jp: 'これは私の傘です。', reading: 'これは わたしの かさです。', zh: '這是我的傘。', voice: 'zundamon', audio: `${DAY2_AUDIO}/gram-6-1.mp3` },
        { jp: 'それは日本語の辞書です。', reading: 'それは にほんごの じしょです。', zh: '那是日語字典。', voice: 'zundamon', audio: `${DAY2_AUDIO}/gram-6-2.mp3` },
      ],
    },
  ],
  dialogue: [
    { jp: 'あのう、それは何ですか。', reading: 'あのう、それは なんですか。', zh: '請問，那是什麼？', voice: 'hau', audio: `${DAY2_AUDIO}/dlg-1.mp3` },
    { jp: 'これですか。これは日本語の辞書です。', reading: 'これですか。これは にほんごの じしょです。', zh: '這個嗎？這是日語字典。', voice: 'miko', audio: `${DAY2_AUDIO}/dlg-2.mp3` },
    { jp: 'そうですか。あの本も日本語の本ですか。', reading: 'そうですか。あの ほんも にほんごの ほんですか。', zh: '這樣啊。那本書也是日語的書嗎？', voice: 'hau', audio: `${DAY2_AUDIO}/dlg-3.mp3` },
    { jp: 'いいえ、そうじゃありません。あれは英語の本です。', reading: 'いいえ、そうじゃ ありません。あれは えいごの ほんです。', zh: '不是的。那是英語的書。', voice: 'miko', audio: `${DAY2_AUDIO}/dlg-4.mp3` },
    { jp: 'そうですか。その時計はミコさんの時計ですか。', reading: 'そうですか。その とけいは ミコさんの とけいですか。', zh: '這樣啊。那支錶是ミコ的錶嗎？', voice: 'hau', audio: `${DAY2_AUDIO}/dlg-5.mp3` },
    { jp: 'はい、そうです。これは私の時計です。', reading: 'はい、そうです。これは わたしの とけいです。', zh: '是的。這是我的錶。', voice: 'miko', audio: `${DAY2_AUDIO}/dlg-6.mp3` },
    { jp: 'これ、お土産です。どうぞ。', reading: 'これ、おみやげです。どうぞ。', zh: '這個是伴手禮，請收下。', voice: 'hau', audio: `${DAY2_AUDIO}/dlg-7.mp3` },
    { jp: 'あ、どうも。コーヒーですか。', reading: 'あ、どうも。コーヒーですか。', zh: '啊，謝謝。是咖啡嗎？', voice: 'miko', audio: `${DAY2_AUDIO}/dlg-8.mp3` },
    { jp: 'はい、そうです。日本のコーヒーです。', reading: 'はい、そうです。にほんの コーヒーです。', zh: '是的。是日本的咖啡。', voice: 'hau', audio: `${DAY2_AUDIO}/dlg-9.mp3` },
  ],
  practice: [
    { q: '「これは本です。」を疑問文にしてください。', a: 'これは本ですか。' },
    { q: '想問「對方手邊」的東西是什麼，該用これ、それ、あれ 哪一個？', a: 'それ。これ＝離自己近，それ＝離對方近，あれ＝離兩人都遠。' },
    { q: '填入助詞：これは日本語___辞書です。（日語的字典）', a: 'の' },
    { q: '填入：___人は先生です。（指遠處的那個人）', a: 'あの' },
    { q: '「あれは時計ですか。」不是的時候，怎麼回答？', a: 'いいえ、そうじゃありません。（或：いいえ、そうではありません。）' },
    { q: '「これは本ですか、雑誌ですか。」如果是雜誌，要怎麼回答？', a: '雑誌です。（選擇疑問句不用「はい／いいえ」，直接說選到的那個。）' },
    { q: '「この」和「これ」有什麼不一樣？', a: '「これ」自己就是名詞，可以單獨用；「この」後面一定要接名詞，例如「この本」。' },
    { q: '「これは何ですか」的「何」怎麼唸？', a: '「なん」（接在「です」前面時唸なん）。' },
    { q: '用日文說：「這是我的傘。」', a: 'これは私の傘です。' },
    { q: '對話中，はう問那支錶是不是ミコ的，ミコ怎麼回答？', a: '「はい、そうです。これは私の時計です。」（是她自己的錶）' },
    { q: '用日文問對方：「那是報紙還是雜誌？」（指對方手邊的東西）', a: 'それは新聞ですか、雑誌ですか。' },
    { q: '用日文問：「那（遠處的）是原子筆還是鉛筆？」', a: 'あれはボールペンですか、鉛筆ですか。' },
    { q: '有人指著遠處的電視問「あれはラジオですか」，怎麼回答？', a: 'いいえ、そうじゃありません。あれはテレビです。' },
    { q: '用日文說：「這是我的包包，那（遠處的）是老師的桌子。」', a: 'これは私のかばんです。あれは先生の机です。' },
    { q: '「これは私のノートです。」を否定文にしてください。', a: 'これは私のノートではありません。' },
  ],
};

const SPOKEN_AUDIO = 'audio/stage-2/spoken';

/** @type {Lesson} */
const spoken = {
  id: 'stage2-spoken',
  title: '口語轉換表：教科書日文 → 動畫口語',
  vocab: [],
  grammar: [
    {
      pattern: 'ている → てる',
      jlpt: ['te-iru'],
      note: '口語把「い」省略。「ていない」變「てない」。動畫對話常見縮約形，也會使用完整的「ている」；要能辨認兩種形式。',
      examples: [
        { jp: '雨が降っています。', reading: 'あめが ふって います。', zh: '教科書：正在下雨。', voice: 'sayo', audio: `${SPOKEN_AUDIO}/teru-1.mp3` },
        { jp: '雨が降ってる。', reading: 'あめが ふってる。', zh: '口語：正在下雨。', voice: 'tsumugi', audio: `${SPOKEN_AUDIO}/teru-2.mp3` },
      ],
    },
    {
      pattern: 'てしまう → ちゃう（でしまう → じゃう）',
      jlpt: ['te-shimau-chau'],
      note: '表示「做完了」或「不小心、可惜」。口語說「ちゃう」；前面是「ん」音便時變「じゃう」（死んでしまう → 死んじゃう）。過去式「ちゃった」出現頻率非常高。',
      examples: [
        { jp: '宿題を忘れてしまいました。', reading: 'しゅくだいを わすれて しまいました。', zh: '教科書：我把作業忘了。', voice: 'sayo', audio: `${SPOKEN_AUDIO}/chau-1.mp3` },
        { jp: '宿題、忘れちゃった。', reading: 'しゅくだい、わすれちゃった。', zh: '口語：糟了，我把作業忘了。', voice: 'tsumugi', audio: `${SPOKEN_AUDIO}/chau-2.mp3` },
      ],
    },
    {
      pattern: 'ておく → とく（でおく → どく）',
      jlpt: ['te-oku'],
      note: '表示「事先做好」。口語縮成「とく」，語氣輕鬆。',
      examples: [
        { jp: '先に買っておきます。', reading: 'さきに かって おきます。', zh: '教科書：我先買好。', voice: 'sayo', audio: `${SPOKEN_AUDIO}/toku-1.mp3` },
        { jp: '先に買っとく。', reading: 'さきに かっとく。', zh: '口語：我先買起來。', voice: 'tsumugi', audio: `${SPOKEN_AUDIO}/toku-2.mp3` },
      ],
    },
    {
      pattern: 'ては → ちゃ（では → じゃ）',
      jlpt: ['te-wa-ikenai'],
      note: '「〜てはいけない／ダメ」的口語是「〜ちゃいけない／ダメ」，表示禁止。動畫名句「逃げちゃダメだ」就是這個縮約。',
      examples: [
        { jp: 'ここで遊んではいけません。', reading: 'ここで あそんでは いけません。', zh: '教科書：不可以在這裡玩。', voice: 'sayo', audio: `${SPOKEN_AUDIO}/cha-1.mp3` },
        { jp: 'ここで遊んじゃダメ。', reading: 'ここで あそんじゃ ダメ。', zh: '口語：不可以在這裡玩。', voice: 'tsumugi', audio: `${SPOKEN_AUDIO}/cha-2.mp3` },
      ],
    },
    {
      pattern: 'なければ → なきゃ',
      jlpt: ['nakereba-naranai-nakute-wa-ikenai'],
      note: '「〜なければならない」是「非…不可」。口語縮成「なきゃ」，後面的「ならない／いけない」常整段省略，單獨一句「行かなきゃ」就成立。',
      examples: [
        { jp: '早く行かなければなりません。', reading: 'はやく いかなければ なりません。', zh: '教科書：我必須快點去。', voice: 'sayo', audio: `${SPOKEN_AUDIO}/nakya-1.mp3` },
        { jp: '早く行かなきゃ。', reading: 'はやく いかなきゃ。', zh: '口語：得快點去才行。', voice: 'tsumugi', audio: `${SPOKEN_AUDIO}/nakya-2.mp3` },
      ],
    },
    {
      pattern: 'のだ／のです → んだ／んです',
      jlpt: ['n-desu-no-desu'],
      note: '說明原因、狀況或帶出心情的語氣（「其實是這樣啦」）。口語的「の」變成「ん」。疑問句更常直接用「の？」結尾。',
      examples: [
        { jp: '実は、行きたくないのです。', reading: 'じつは、いきたくないのです。', zh: '教科書：其實我不想去。', voice: 'sayo', audio: `${SPOKEN_AUDIO}/nda-1.mp3` },
        { jp: '実は、行きたくないんだ。', reading: 'じつは、いきたくないんだ。', zh: '口語：其實我不想去啦。', voice: 'tsumugi', audio: `${SPOKEN_AUDIO}/nda-2.mp3` },
      ],
    },
    {
      pattern: 'と言う → って',
      jlpt: ['to-iu-say'],
      note: '轉述別人的話時，口語常把「と」換成「って」，連「言う」都可以省略，帶有「聽說」的傳聞語氣。',
      examples: [
        { jp: '田中さんは来ないと言いました。', reading: 'たなかさんは こないと いいました。', zh: '教科書：田中先生說他不來。', voice: 'sayo', audio: `${SPOKEN_AUDIO}/tte-1.mp3` },
        { jp: '田中さん、来ないって。', reading: 'たなかさん、こないって。', zh: '口語：田中說他不來喔。', voice: 'tsumugi', audio: `${SPOKEN_AUDIO}/tte-2.mp3` },
      ],
    },
    {
      pattern: 'ら抜き言葉（食べられる → 食べれる）',
      jlpt: ['eru-rareru-potential'],
      note: '一段動詞（食べる、見る、起きる）的可能形，口語常把「ら」拿掉。聽得懂就好，考試與正式文章仍用完整的「られる」。五段動詞（行く → 行ける）本來就沒有「ら」。',
      examples: [
        { jp: '朝ごはんが食べられません。', reading: 'あさごはんが たべられません。', zh: '教科書：我吃不下早餐。', voice: 'sayo', audio: `${SPOKEN_AUDIO}/rasnuki-1.mp3` },
        { jp: '朝ごはん、食べれない。', reading: 'あさごはん、たべれない。', zh: '口語：早餐吃不下。', voice: 'tsumugi', audio: `${SPOKEN_AUDIO}/rasnuki-2.mp3` },
      ],
    },
    {
      pattern: '語尾：よ／ね／よね',
      jlpt: ['yo', 'ne'],
      note: '「よ」告訴對方對方可能不知道的事；「ね」尋求對方同意、共鳴；「よね」是「我覺得是這樣，對吧？」的確認。三個都沒有實際詞義，卻決定了整句的態度。',
      examples: [
        { jp: 'このラーメン、おいしいよ。', reading: 'この ラーメン、おいしいよ。', zh: '這碗拉麵很好吃喔（我告訴你）。', voice: 'tsumugi', audio: `${SPOKEN_AUDIO}/yone-1.mp3` },
        { jp: 'このラーメン、おいしいよね。', reading: 'この ラーメン、おいしいよね。', zh: '這碗拉麵很好吃，對吧？', voice: 'hau', audio: `${SPOKEN_AUDIO}/yone-2.mp3` },
      ],
    },
    {
      pattern: '語尾：ぞ／ぜ／わ／かしら（角色語氣）',
      jlpt: ['kana-kashira'],
      note: '「ぞ」「ぜ」是男性化、帶力道的斷定，動畫裡常見於熱血角色；「わ」「かしら」是女性化或大小姐口吻的語氣。這些語尾也會出現在現實口語中，語氣取決於說話者、方言與場合；先學會辨認角色口吻，使用時注意對象與情境。',
      examples: [
        { jp: 'そろそろ行くぞ。', reading: 'そろそろ いくぞ。', zh: '差不多該出發了！（男性、有力）', voice: 'nana', audio: `${SPOKEN_AUDIO}/kyara-1.mp3` },
        { jp: 'あの人、誰かしら。', reading: 'あの ひと、だれかしら。', zh: '那個人是誰呢？（女性、自言自語）', voice: 'miko', audio: `${SPOKEN_AUDIO}/kyara-2.mp3` },
      ],
    },
  ],
  dialogue: [],
  practice: [
    { q: '把「雨が降っています。」改成口語縮約形。', a: '雨が降ってる。' },
    { q: '把「宿題を忘れてしまった。」改成口語縮約形。', a: '宿題、忘れちゃった。' },
    { q: '把「行かなければならない。」改成口語縮約形。', a: '行かなきゃ。（或行かなきゃならない）' },
    { q: '把「ここで遊んではいけない。」改成口語縮約形。', a: 'ここで遊んじゃいけない。（或遊んじゃダメ）' },
    { q: '「食べられない」的ら抜き形式是什麼？', a: '食べれない' },
    { q: '想向對方確認「你也這樣覺得吧」，句尾用「よ」還是「ね」（或「よね」）？', a: 'ね（或よね）。「よ」是告知對方不知道的事。' },
  ],
};

const QUOTES_AUDIO = 'audio/stage-2/quotes';

// 每句只收單句短台詞，標明出處，解說為自己撰寫。音檔一律用 VOICEVOX 自製合成，不使用原配音。
// 台詞用字已用網路搜尋交叉確認（二手來源，非原作台本）；首批只是常見名句，之後依使用者想聽懂的作品增補。
/** @type {Lesson} */
const quotes = {
  id: 'stage2-quotes',
  title: '動畫與遊戲名句：短句與口語重點',
  vocab: [],
  grammar: [],
  dialogue: [],
  quotes: [
    {
      jp: '諦めたらそこで試合終了ですよ。',
      reading: 'あきらめたら そこで しあい しゅうりょう ですよ。',
      zh: '一旦放棄，比賽就在那裡結束了。',
      voice: 'sayo',
      audio: `${QUOTES_AUDIO}/slamdunk.mp3`,
      source: 'SLAM DUNK（安西先生）',
      note: '「〜たら」是「一旦…就」；「そこで」指「就在那個時間點」；句尾「ですよ」是禮貌語加上「我告訴你」的提醒語氣。',
    },
    {
      jp: 'お前はもう死んでいる。',
      reading: 'おまえは もう しんで いる。',
      zh: '你已經死了。',
      voice: 'nana',
      audio: `${QUOTES_AUDIO}/hokuto.mp3`,
      source: '北斗の拳（ケンシロウ）',
      note: '「お前」是對同輩或晚輩的粗魯稱呼；「死んでいる」的「ている」表結果狀態（已經是死的狀態），不是「正在死」，口語會縮成「死んでる」。',
    },
    {
      jp: '真実はいつもひとつ！',
      reading: 'しんじつは いつも ひとつ！',
      zh: '真相永遠只有一個！',
      voice: 'tsumugi',
      audio: `${QUOTES_AUDIO}/conan.mp3`,
      source: '名探偵コナン（江戸川コナン）',
      note: '名詞句，省略了「です／だ」，短促有力。「は」提示主題，「いつも」是「總是」。這句以動畫版與劇場版的招牌決め台詞最為人所知。',
    },
    {
      jp: '逃げちゃダメだ。',
      reading: 'にげちゃ ダメだ。',
      zh: '不能逃避。',
      voice: 'neko-vy',
      audio: `${QUOTES_AUDIO}/eva.mp3`,
      source: '新世紀エヴァンゲリオン（碇シンジ）',
      note: '「逃げてはダメだ」的口語縮約（ては → ちゃ，見口語轉換表）。「ダメ」是「不行」。',
    },
    {
      jp: '月に代わっておしおきよ！',
      reading: 'つきに かわって おしおきよ！',
      zh: '代替月亮，懲罰你！',
      voice: 'miko',
      audio: `${QUOTES_AUDIO}/sailormoon.mp3`,
      source: '美少女戦士セーラームーン',
      note: '「〜に代わって」是「代替…」；「おしおき」原本是對小孩的責罰，帶點俏皮；句尾「よ」是告知語氣，這裡偏女性化。',
    },
    {
      jp: '海賊王におれはなる！',
      reading: 'かいぞくおうに おれは なる！',
      zh: '我要成為海賊王！',
      voice: 'zunko',
      audio: `${QUOTES_AUDIO}/onepiece.mp3`,
      source: 'ONE PIECE（モンキー・D・ルフィ）',
      note: '平常語序是「おれは海賊王になる」，把「海賊王に」提到句首是倒裝，用來強調目標。「おれ」是男性自稱；「なる」現在形在這裡表決心。',
    },
    {
      jp: '私、気になります！',
      reading: 'わたし、きに なります！',
      zh: '我很在意（好奇）！',
      voice: 'hau',
      audio: `${QUOTES_AUDIO}/hyouka.mp3`,
      source: '氷菓（千反田える）',
      note: '「気になる」是「放不下心、忍不住在意」，用「なる」表示是自然變成這樣，而非刻意。「私、」後面停頓並省略「は」，是口語習慣。',
    },
    {
      jp: '僕は新世界の神となる。',
      reading: 'ぼくは しんせかいの かみと なる。',
      zh: '我要成為新世界的神。',
      voice: 'chuugoku-usagi',
      audio: `${QUOTES_AUDIO}/deathnote.mp3`,
      source: 'DEATH NOTE（夜神月）',
      note: '「〜となる」和「〜になる」都是「成為」，「となる」較書面、莊重。「僕」比「おれ」溫和，可以和 ONE PIECE「海賊王におれはなる」的「おれ」對照自稱的語感。',
    },
    {
      jp: 'なんとかなれーッ！',
      reading: 'なんとか なれーッ！',
      zh: '一定要成功啊！（拼了！）',
      voice: 'neko-vy',
      audio: `${QUOTES_AUDIO}/chiikawa-nantoka.mp3`,
      source: 'ちいかわ（ハチワレ）',
      note: '「なんとかなる」（總會有辦法）的命令形「なれ」。這裡不是命令別人，而是替自己或事情打氣、祈求好結果。拉長的「ー」和小「ッ」表示用力喊出來的語氣。',
    },
    {
      jp: 'ヤダッ！',
      reading: 'ヤダッ！',
      zh: '不要！',
      voice: 'hau',
      audio: `${QUOTES_AUDIO}/chiikawa-yada.mp3`,
      source: 'ちいかわ（ちいかわ）',
      note: '「やだ」是「いやだ」的口語縮略，表示拒絕或嫌惡。小「ッ」讓語氣變得急促、斬釘截鐵。',
    },
    {
      jp: 'ポケモンゲットだぜ！',
      reading: 'ポケモン ゲットだぜ！',
      zh: '收服寶可夢囉！',
      voice: 'nana',
      audio: `${QUOTES_AUDIO}/pokemon-get.mp3`,
      source: 'ポケットモンスター（アニメ・サトシ）',
      note: '「ゲット」是英語 get 借來的外來語，「ゲットする」就是「得到、抓到」。句尾「だぜ」是「だ」加上男性化、帶勁的「ぜ」（見口語轉換表的「ぞ／ぜ」）。',
    },
    {
      jp: 'ピカチュウ、きみに決めた！',
      reading: 'ピカチュウ、きみに きめた！',
      zh: '皮卡丘，就決定是你了！',
      voice: 'tsumugi',
      audio: `${QUOTES_AUDIO}/pokemon-kimi.mp3`,
      source: 'ポケットモンスター（アニメ・サトシ）',
      note: '「AをBに決める」是在幾個選項裡選定 B，用「〜に決めた」表示「就決定是你了」。「決めた」的過去式在這裡是「決心已下」，不是過去發生的事。「きみ」是對同輩或夥伴的親暱稱呼。',
    },
    {
      jp: 'やなかんじー！',
      reading: 'やな かんじー！',
      zh: '真是討厭的感覺～！',
      voice: 'zundamon',
      audio: `${QUOTES_AUDIO}/pokemon-rocket.mp3`,
      source: 'ポケットモンスター（アニメ・ロケット団）',
      note: '「やな」是「いやな」的口語縮略（頭一個「い」脫落），「かんじ」是「感じ」，整句就是「いやな感じだ」。拖長尾音是敗北時的招牌耍寶語氣。',
    },
    {
      jp: 'えへってなんだよ！',
      reading: 'えへって なんだよ！',
      zh: '什麼「嘿嘿」啊！',
      voice: 'miko',
      audio: `${QUOTES_AUDIO}/genshin-paimon.mp3`,
      source: '原神（パイモン）',
      note: '「〜ってなんだよ」是「〜とは何だ」的口語吐槽：「って」引用剛聽到的詞，句尾「なんだよ」帶出不滿或吐槽。ウェンティ用「えへ」矇混過關之後，パイモン用這句回嘴，成為知名的網路梗。',
    },
    {
      jp: '稲光、すなわち永遠なり。',
      reading: 'いなびかり、すなわち えいえん なり。',
      zh: '閃電，即是永恆。',
      voice: 'chuugoku-usagi',
      audio: `${QUOTES_AUDIO}/genshin-raiden.mp3`,
      source: '原神（雷電将軍）',
      note: '「すなわち」是「換句話說、即是」；句尾「なり」是文言（古文）的斷定，相當於現代的「である」，聽起來莊嚴、像宣言。屬於角色語氣，日常對話不會這樣說。',
    },
    {
      jp: 'それがオレの忍道だ！',
      reading: 'それが オレの にんどうだ！',
      zh: '這就是我的忍道！',
      voice: 'nana',
      audio: `${QUOTES_AUDIO}/naruto-nindo.mp3`,
      source: 'NARUTO -ナルト-（うずまきナルト）',
      note: '「忍道」是「身為忍者的生存之道」，也就是自己信奉、絕不違背的原則。「それが」的「が」強調「正是這個」。ナルト的口癖是句尾加「〜だってばよ」，屬於他個人的角色語氣。',
    },
    {
      jp: '勇者ヒンメルならそうした。',
      reading: 'ゆうしゃ ヒンメルなら そうした。',
      zh: '換作勇者辛美爾，就會這麼做。',
      voice: 'sayo',
      audio: `${QUOTES_AUDIO}/frieren-himmel.mp3`,
      source: '葬送のフリーレン（作中反覆出現的一句話）',
      note: '「Aなら」是「如果是 A 的話、換作是 A」；「そうした」用過去式，是回想「當年他就是這麼做的」，把它當作自己現在行動的依據。',
    },
    {
      jp: '魔法は探し求めている時が一番楽しいんだよ。',
      reading: 'まほうは さがしもとめて いる ときが いちばん たのしいんだよ。',
      zh: '魔法啊，在尋找的時候最有趣了。',
      voice: 'chuugoku-usagi',
      audio: `${QUOTES_AUDIO}/frieren-magic.mp3`,
      source: '葬送のフリーレン（フリーレン）',
      note: '「〜ている時が一番〜」是「在…的時候最…」。句尾「んだよ」是「のだ」的口語（見口語轉換表），用來向對方解釋「事情是這樣的喔」。',
    },
    {
      jp: '涙雨 降りて溢るる 渡り川',
      reading: 'なみだあめ ふりて あふるる わたりがわ',
      zh: '淚雨落下，滿溢了渡川。',
      voice: 'sayo',
      audio: `${QUOTES_AUDIO}/hsr-yomi.mp3`,
      source: '崩壊：スターレイル（黄泉）',
      note: '五、七、五音節的和歌風一句，用的是文言（古文）：「溢るる」是「溢れる」的文語連體形，「渡り川」是「要渡過的河」，也是三途川的別名。現代日語不會這樣說，屬於角色的詩意台詞。',
    },
    {
      jp: '殴ったね？',
      reading: 'なぐったね？',
      zh: '你居然動手打我？',
      voice: 'miko',
      audio: `${QUOTES_AUDIO}/hsr-march7.mp3`,
      source: '崩壊：スターレイル（三月なのか）',
      note: '「殴る」的過去式「殴った」加終助詞「ね」，用來確認事實並帶著驚訝或指責的語氣：「你打我喔？」。這是她天賦反擊時的戰鬥語音。',
    },
    {
      jp: 'クルクルー！',
      reading: 'クルクルー！',
      zh: '（轉圈時的掛聲，沒有字面意思）',
      voice: 'tsumugi',
      audio: `${QUOTES_AUDIO}/hsr-herta.mp3`,
      source: '崩壊：スターレイル（ヘルタ）',
      note: '沒有字面意義的掛聲，是ヘルタ發動追加攻擊時的語音，也成為網路梗。學它是為了聽出拉長音「ー」和節奏，不是學詞彙。',
    },
    {
      jp: '心を燃やせ！',
      reading: 'こころを もやせ！',
      zh: '燃燒你的心！',
      voice: 'nana',
      audio: `${QUOTES_AUDIO}/kimetsu-kokoro.mp3`,
      source: '鬼滅の刃（煉獄杏寿郎）',
      note: '「燃やす」（把…點燃）的命令形「燃やせ」。「燃える」是自動詞（自己燃燒），「燃やす」是他動詞，這裡表示要「主動點燃內心的鬥志」。命令形語氣強硬，多用在激勵或上對下。',
    },
    {
      jp: 'うまい！',
      reading: 'うまい！',
      zh: '好吃！',
      voice: 'zunko',
      audio: `${QUOTES_AUDIO}/kimetsu-umai.mp3`,
      source: '鬼滅の刃（煉獄杏寿郎）',
      note: '「うまい」是「おいしい」較男性化的口語說法（漢字寫「旨い」），也能表示「厲害、高明」。他邊吃便當邊連喊三次，是直率性格的代表。',
    },
    {
      jp: '胸を張って生きろ。',
      reading: 'むねを はって いきろ。',
      zh: '要挺起胸膛活下去。',
      voice: 'sayo',
      audio: `${QUOTES_AUDIO}/kimetsu-mune.mp3`,
      source: '鬼滅の刃（煉獄杏寿郎）',
      note: '「胸を張る」是慣用語，字面是「挺起胸膛」，引申為「抬頭挺胸、問心無愧」。「張って」是て形，後面接「生きろ」（生きる的命令形）。',
    },
    {
      jp: 'だが断る！',
      reading: 'だが ことわる！',
      zh: '可是我拒絕！',
      voice: 'nana',
      audio: `${QUOTES_AUDIO}/jojo-rohan.mp3`,
      source: 'ジョジョの奇妙な冒険（岸辺露伴）',
      note: '「だが」是「可是、但是」，比「でも」更書面、更強硬；「断る」是「拒絕」，用原形直接當句子，語氣不留餘地，聽起來像宣言。',
    },
    {
      jp: 'やれやれだぜ。',
      reading: 'やれやれだぜ。',
      zh: '唉，真是的。',
      voice: 'sayo',
      audio: `${QUOTES_AUDIO}/jojo-jotaro.mp3`,
      source: 'ジョジョの奇妙な冒険（空条承太郎）',
      note: '「やれやれ」是無奈或嫌麻煩時的嘆息，相當於「唉，真是的」。句尾「だぜ」是男性化、帶勁的語氣（見口語轉換表的「ぞ／ぜ」）。',
    },
    {
      jp: '無駄無駄無駄無駄！',
      reading: 'むだ むだ むだ むだ！',
      zh: '沒用沒用沒用沒用！',
      voice: 'nana',
      audio: `${QUOTES_AUDIO}/jojo-dio.mp3`,
      source: 'ジョジョの奇妙な冒険（DIO）',
      note: '「無駄」是「白費、沒用」。原作與動畫裡這句會連續重複很多次，這裡只收縮短版；聽的重點是節奏和氣勢，不是詞彙。',
    },
    {
      jp: 'あたしのココロ、アンロック！',
      reading: 'あたしの ココロ、アンロック！',
      zh: '我的心，解鎖！',
      voice: 'tsumugi',
      audio: `${QUOTES_AUDIO}/shugochara-amu.mp3`,
      source: 'しゅごキャラ！（日奈森あむ）',
      note: '「アンロック」是英語 unlock（解鎖），「ココロ」刻意用片假名，強調的是「心」這個概念。「あたし」是女性口語的自稱，比「わたし」更隨性。',
    },
    {
      jp: 'お前がいなくなるとダメになるのは俺のほうだ。',
      reading: 'おまえが いなくなると ダメになるのは おれの ほうだ。',
      zh: '你要是不在了，會撐不下去的是我才對。',
      voice: 'neko-vy',
      audio: `${QUOTES_AUDIO}/kodocha-hayama.mp3`,
      source: 'こどものおもちゃ（羽山秋人）',
      note: '「〜のは俺のほうだ」是分裂強調句：把想強調的「是我這一邊」放在最後。「ダメになる」是「變得不行、垮掉」，「〜と」表示「一旦…就」，「お前」「俺」是男性口語的第二、第一人稱。',
    },
    {
      jp: '思うだけでいーんだ。見返りはいらない。',
      reading: 'おもうだけで いーんだ。みかえりは いらない。',
      zh: '只要在心裡想著就好，我不求回報。',
      voice: 'hau',
      audio: `${QUOTES_AUDIO}/kodocha-sana.mp3`,
      source: 'こどものおもちゃ（倉田紗南）',
      note: '「いーんだ」是「いいんだ」拉長音的口語，「〜んだ」是「のだ」，帶著說明、堅定的語氣。「見返り」是「回報」，「いらない」是「不需要」。',
    },
    {
      jp: 'おすわり！',
      reading: 'おすわり！',
      zh: '坐下！',
      voice: 'miko',
      audio: `${QUOTES_AUDIO}/inuyasha-osuwari.mp3`,
      source: '犬夜叉（日暮かごめ）',
      note: '「おすわり」是對狗說的「坐下」，由「座る」的名詞形加上美化語「お」構成。在作品裡，かごめ用這個口令讓被念珠束縛的犬夜叉倒地。',
    },
    {
      jp: 'ただの人間には興味ありません。',
      reading: 'ただの にんげんには きょうみ ありません。',
      zh: '普通的人類我沒有興趣。',
      voice: 'tsumugi',
      audio: `${QUOTES_AUDIO}/haruhi-jikoshoukai.mp3`,
      source: '涼宮ハルヒの憂鬱（涼宮ハルヒ）',
      note: '「ただの〜」是「僅僅是、普通的」，「〜には興味ありません」是禮貌的否定「對…沒有興趣」，語氣禮貌卻很傲慢。這是第一集入學自我介紹的開場句，後面接著點名想找的宇宙人、未來人等等。',
    },
    {
      jp: 'やれやれ。',
      reading: 'やれやれ。',
      zh: '唉，真是的。',
      voice: 'sayo',
      audio: `${QUOTES_AUDIO}/haruhi-kyon.mp3`,
      source: '涼宮ハルヒの憂鬱（キョン）',
      note: '「やれやれ」是無奈、嫌麻煩時的嘆息，是キョン的口癖，他常在旁白裡用。ジョジョ承太郎的「やれやれだぜ」是同一個詞加上男性化的語尾。',
    },
    {
      jp: '「あいしてる」を知りたいのです。',
      reading: '「あいしてる」を しりたいのです。',
      zh: '我想知道什麼是「愛」。',
      voice: 'hau',
      audio: `${QUOTES_AUDIO}/violet-know.mp3`,
      source: 'ヴァイオレット・エヴァーガーデン（ヴァイオレット）',
      note: '「知りたい」是「想知道」，「のです」是「のだ」的禮貌形（見口語轉換表），她講話一律用丁寧語，用「のです」說明自己的心意與狀況。',
    },
    {
      jp: '心から、愛してる。',
      reading: 'こころから、あいしてる。',
      zh: '我發自內心愛你。',
      voice: 'zunko',
      audio: `${QUOTES_AUDIO}/violet-gilbert.mp3`,
      source: 'ヴァイオレット・エヴァーガーデン（ギルベルト）',
      note: '「愛してる」是「愛している」省略「い」的口語（見口語轉換表的「ている → てる」），是直接的告白。「心から」是「發自內心」，中間的停頓是台詞的節奏。',
    },
    {
      jp: '女のコなんだから気をつけなきゃ。',
      reading: 'おんなのコなんだから きを つけなきゃ。',
      zh: '你是女孩子，要小心一點才行。',
      voice: 'neko-vy',
      audio: `${QUOTES_AUDIO}/hanako-kiwotsukete.mp3`,
      source: '地縛少年花子くん（花子くん）',
      note: '「なんだから」表示理由（因為是女孩子）；「気をつけなきゃ」是「気をつけなければ（ならない）」的口語（見口語轉換表的「なければ → なきゃ」），後面的「ならない」整段省略。',
    },
    {
      jp: '好きな人に会いに来たの！',
      reading: 'すきな ひとに あいに きたの！',
      zh: '我是來見喜歡的人的！',
      voice: 'miko',
      audio: `${QUOTES_AUDIO}/hanako-nene.mp3`,
      source: '地縛少年花子くん（八尋寧々）',
      note: '「〜に会いに来る」是「來見…」，前面的「に」表示目的。句尾「の」是說明理由的口語（等於「んだ」），女性更常用，語氣理直氣壯。',
    },
    {
      jp: 'もし私を処刑する場合、毒殺にしていただけませんか。',
      reading: 'もし わたしを しょけいする ばあい、どくさつに して いただけませんか。',
      zh: '如果要處死我的話，可以請您用毒殺嗎？',
      voice: 'sayo',
      audio: `${QUOTES_AUDIO}/kusuriya-poison.mp3`,
      source: '薬屋のひとりごと（猫猫）',
      note: '「もし〜場合」是「如果…的情況下」；「〜にしていただけませんか」是很禮貌的請求「可以請您改成…嗎」。內容卻是請對方用毒殺處死自己，禮貌與內容的反差正是猫猫的個性。',
    },
    {
      jp: 'みんな、閉じこもった空気に毒されていく。',
      reading: 'みんな、とじこもった くうきに どくされて いく。',
      zh: '大家都會被封閉的空氣毒害。',
      voice: 'chuugoku-usagi',
      audio: `${QUOTES_AUDIO}/kusuriya-air.mp3`,
      source: '薬屋のひとりごと（猫猫）',
      note: '「毒される」是「毒す」的被動形，字面是「被毒害」，引申為「被不好的氛圍或影響侵蝕」，也呼應作品的「毒」主題。「閉じこもる」是「關在裡面、封閉」，「〜ていく」表示逐漸變化下去。',
    },
    {
      jp: '俺は絶えずレベルアップしている。',
      reading: 'おれは たえず レベルアップして いる。',
      zh: '我一直在不斷升級。',
      voice: 'nana',
      audio: `${QUOTES_AUDIO}/sololeveling-levelup.mp3`,
      source: '俺だけレベルアップな件（水篠旬）',
      note: '「絶えず」是「不間斷地」，比「ずっと」書面；「〜ている」表示持續進行，口語會縮成「レベルアップしてる」。「レベルアップ」是外來語，可以直接接「する」變成動詞。',
    },
    {
      jp: '弱いからなめられるんだ。',
      reading: 'よわいから なめられるんだ。',
      zh: '就是因為弱，才會被人瞧不起啊。',
      voice: 'neko-vy',
      audio: `${QUOTES_AUDIO}/sololeveling-weak.mp3`,
      source: '俺だけレベルアップな件（水篠旬）',
      note: '「弱いから」是理由；「なめられる」是「なめる」（瞧不起）的被動形；句尾「んだ」（のだ）帶說明、自省的語氣，整句是「就是因為弱才會這樣」。',
    },
    {
      jp: '心臓を捧げよ！',
      reading: 'しんぞうを ささげよ！',
      zh: '獻出你的心臟！',
      voice: 'nana',
      audio: `${QUOTES_AUDIO}/aot-erwin.mp3`,
      source: '進撃の巨人（エルヴィン・スミス）',
      note: '「捧げる」的命令形「捧げよ」是較古風、莊重的命令形，比口語的「捧げろ」更像號令。在作品裡是調查兵團的敬禮口令，表示願意獻出性命。',
    },
    {
      jp: '駆逐してやる！',
      reading: 'くちく してやる！',
      zh: '我要把你們驅逐殆盡！',
      voice: 'zundamon',
      audio: `${QUOTES_AUDIO}/aot-eren.mp3`,
      source: '進撃の巨人（エレン・イェーガー）',
      note: '「〜してやる」是「我非…不可」的決心或威嚇，「やる」在這裡是「給對方好看」的意思，語氣粗魯。「駆逐」是「驅逐、消滅」。原句後面還接「この世から…一匹…残らず」，這裡只收前半。',
    },
    {
      jp: '大丈夫、僕最強だから。',
      reading: 'だいじょうぶ、ぼく さいきょうだから。',
      zh: '沒問題，因為我是最強的。',
      voice: 'sayo',
      audio: `${QUOTES_AUDIO}/jjk-gojo.mp3`,
      source: '呪術廻戦（五条悟）',
      note: '句尾的「〜だから」是「因為…（所以請放心）」的省略說法，把理由當作結論。「僕最強」省略了主題助詞「は」，是很口語的說法。',
    },
    {
      jp: 'わくわく！',
      reading: 'わくわく！',
      zh: '好期待！',
      voice: 'hau',
      audio: `${QUOTES_AUDIO}/spyfamily-anya.mp3`,
      source: 'SPY×FAMILY（アーニャ）',
      note: '「わくわく」是擬態語，表示期待到心跳加速。アーニャ是小孩，說話常用簡單的擬態語，還有不標準的日語（例如「あざざます」），這是角色設定，不要當成標準日語模仿。',
    },
    {
      jp: '私が来た！',
      reading: 'わたしが きた！',
      zh: '因為有我在這裡！',
      voice: 'tsumugi',
      audio: `${QUOTES_AUDIO}/mha-allmight.mp3`,
      source: '僕のヒーローアカデミア（オールマイト）',
      note: '完整的句子是「もう大丈夫！何故って？私が来た！」，「何故って」是自問自答，引出理由。「私が来た」的「が」強調「正是我來了」。',
    },
    {
      jp: '君が救けを求める顔してた',
      reading: 'きみが たすけを もとめる かお してた',
      zh: '因為你露出了求救的表情。',
      voice: 'neko-vy',
      audio: `${QUOTES_AUDIO}/mha-deku.mp3`,
      source: '僕のヒーローアカデミア（緑谷出久）',
      note: '「救け」是「助け」的另一種寫法，念作「たすけ」。「顔してた」是「顔をしていた」省略「を」的口語，「ている → てる」再變成過去式（見口語轉換表）。',
    },
    {
      jp: '坊やだからさ',
      reading: 'ぼうやだからさ',
      zh: '因為他是個毛頭小子啊。',
      voice: 'sayo',
      audio: `${QUOTES_AUDIO}/gundam-bouya.mp3`,
      source: '機動戦士ガンダム（シャア・アズナブル）',
      note: '「坊や」是對小孩或年輕人的稱呼，帶點輕視；「だからさ」是「だから」加上口語終助詞「さ」，表示「理由就是這樣啊」。',
    },
    {
      jp: '認めたくないものだな',
      reading: 'みとめたく ないものだな',
      zh: '真是不願承認啊。',
      voice: 'chuugoku-usagi',
      audio: `${QUOTES_AUDIO}/gundam-mitometakunai.mp3`,
      source: '機動戦士ガンダム（シャア・アズナブル）',
      note: '「〜たくない」是「不想…」，「ものだな」是「真是…啊」的感嘆，帶著自嘲。原句後面還接「自分自身の若さゆえの過ちというものを」，這裡只收前半。',
    },
    {
      jp: 'オラ、ワクワクしてきたぞ！',
      reading: 'オラ、ワクワクして きたぞ！',
      zh: '我開始興奮起來啦！',
      voice: 'zunko',
      audio: `${QUOTES_AUDIO}/dragonball-wakuwaku.mp3`,
      source: 'ドラゴンボール（孫悟空）',
      note: '「オラ」是「おれ」的方言式說法，是悟空的自稱；「〜てきた」表示「開始變成…的狀態」；句尾「ぞ」是男性化的語尾（見口語轉換表）。',
    },
    {
      jp: 'オッス！オラ悟空！',
      reading: 'オッス！オラ ごくう！',
      zh: '嘿！我是悟空！',
      voice: 'tsumugi',
      audio: `${QUOTES_AUDIO}/dragonball-ossu.mp3`,
      source: 'ドラゴンボール（孫悟空）',
      note: '「オッス」是男生之間隨性打招呼的說法。這句招牌開場白據報導在原作漫畫裡沒有，是動畫次回預告的開頭才固定下來。',
    },
    {
      jp: '僕と契約して、魔法少女になってよ！',
      reading: 'ぼくと けいやくして、まほうしょうじょに なってよ！',
      zh: '和我簽約，成為魔法少女吧！',
      voice: 'miko',
      audio: `${QUOTES_AUDIO}/madoka-kyubey.mp3`,
      source: '魔法少女まどか☆マギカ（キュゥべえ）',
      note: '「〜になってよ」是「請你成為…吧」的請求，用「て形＋よ」比命令柔和，像在哄人。「契約する」是「簽訂契約」。這句話獲得 2011 年「ネット流行語大賞」（網路流行語大賞）銅賞。',
    },
    {
      jp: '嘘はとびきりの愛なんだよ。',
      reading: 'うそは とびきりの あいなんだよ。',
      zh: '謊言是最棒的愛啊。',
      voice: 'hau',
      audio: `${QUOTES_AUDIO}/oshinoko-ai.mp3`,
      source: '推しの子（星野アイ）',
      note: '「とびきり」是「格外、特別（好）」，有些網站寫成「とびっきり」。「愛なんだよ」的「なんだ」是「なのだ」，用來向對方說明「事情是這樣的喔」。',
    },
    {
      jp: '40秒で支度しな！',
      ruby: '{40秒|よんじゅうびょう}で{支度|したく}しな！',
      reading: 'よんじゅうびょうで したくしな！',
      zh: '給你四十秒準備！',
      voice: 'nana',
      audio: `${QUOTES_AUDIO}/laputa-dora.mp3`,
      source: '天空の城ラピュタ（ドーラ）',
      note: '「〜しな」是「〜しなさい」的口語縮略，帶著命令、催促的語氣，多見於長輩對晚輩。「支度」是「準備、打理」；「40秒で」的「で」表示所需的時間或期限。',
    },
    {
      jp: '見ろ！人がゴミのようだ！',
      reading: 'みろ！ひとが ゴミの ようだ！',
      zh: '看啊！人就像垃圾一樣！',
      voice: 'zundamon',
      audio: `${QUOTES_AUDIO}/laputa-muska.mp3`,
      source: '天空の城ラピュタ（ムスカ）',
      note: '「見ろ」是「見る」的命令形；「〜のようだ」是「像…一樣」的比喻，這裡是輕蔑的比喻。語氣傲慢誇張，是反派台詞的典型風格。',
    },
    {
      jp: 'しんでしまうとは なにごとだ！',
      reading: 'しんで しまうとは なにごとだ！',
      zh: '居然死掉了，成何體統！',
      voice: 'sayo',
      audio: `${QUOTES_AUDIO}/dq-king.mp3`,
      source: 'ドラゴンクエスト（王様・初代）',
      note: '「〜とは」表示驚訝或責備；「しんでしまう」是「死んでしまう」（てしまう，口語會縮成「死んじゃう」，見口語轉換表）。系列各作的結尾不同：初代是「なにごとだ」，其他作品有「なさけない」「ふがいない」等。遊戲文字全用平假名。',
    },
    {
      jp: 'イカ、よろしくー！',
      reading: 'イカ、よろしくー！',
      zh: '烏賊，多多指教～！',
      voice: 'miko',
      audio: `${QUOTES_AUDIO}/splatoon-shiokarazu.mp3`,
      source: 'スプラトゥーン（シオカラーズ）',
      note: '遊戲以烏賊（イカ）為主角，所以連打招呼都要加上「イカ」。「よろしく」是「よろしくお願いします」的省略說法，拖長的「ー」是唱歌般的語氣。',
    },
    ...expandedAnimeQuotes,
    ...animeQuotes100,
  ],
  practice: [
    { q: '「逃げちゃダメだ」還原成教科書形是什麼？', a: '逃げてはダメだ（逃げてはいけない）。' },
    { q: '「お前はもう死んでいる」的「死んでいる」是「正在死」還是「已經是死的狀態」？', a: '已經是死的狀態（結果狀態）。' },
    { q: '「海賊王におれはなる」的正常語序是？', a: 'おれは海賊王になる。' },
    { q: '「やなかんじ」的「やな」是哪個詞縮短來的？', a: '「いやな」（頭一個「い」脫落）。' },
    { q: '「ポケモンゲットだぜ」的句尾「ぜ」是男性化還是女性化的語氣？', a: '男性化、帶力道（見口語轉換表的「ぞ／ぜ」）。' },
    { q: '「えへってなんだよ」的「って」在這裡的作用是什麼？', a: '引用剛聽到的詞，相當於「〜という／〜とは」。' },
    { q: '「心を燃やせ」的「燃やせ」是「燃える」還是「燃やす」的命令形？', a: '「燃やす」（他動詞）的命令形。' },
    { q: '「勇者ヒンメルならそうした」的「なら」表示什麼？', a: '「如果是…的話、換作是…」（假設、條件）。' },
    { q: '「魔法は…楽しいんだよ」的「んだよ」是什麼的口語？', a: '「のだ」的口語（見口語轉換表）。' },
    { q: '「胸を張る」的字面意思與慣用意思分別是什麼？', a: '字面是「挺起胸膛」，慣用是「抬頭挺胸、問心無愧」。' },
    { q: 'キョンの「やれやれ」與承太郎的「やれやれだぜ」差在哪裡？', a: '「だぜ」讓語氣更男性化、更有力（見口語轉換表的「ぞ／ぜ」）。' },
    { q: '「女のコなんだから気をつけなきゃ」的「なきゃ」是什麼的縮約？', a: '「なければ（ならない）」（見口語轉換表）。' },
    { q: '「愛してる」是哪個形式省略了什麼？', a: '「愛している」省略「い」（ている → てる）。' },
    { q: '「弱いからなめられるんだ」的「なめられる」是什麼形？', a: '「なめる」的被動形。' },
    { q: '「おすわり」是由什麼構成的？', a: '「座る」的名詞形加上美化語「お」。' },
    { q: '「40秒で支度しな」的「しな」是什麼的縮略？', a: '「しなさい」的口語縮略（命令、催促）。' },
    { q: '「見ろ」與「捧げよ」，哪個是口語、哪個是較古風的命令形？', a: '「見ろ」是口語命令形；「捧げよ」是較古風、莊重的命令形。' },
    { q: '「坊やだからさ」句尾的「さ」是什麼？', a: '口語終助詞，表示「理由就是這樣啊」。' },
    { q: '「顔してた」省略了什麼？', a: '「顔をしていた」（省略「を」，ている → てる）。' },
    { q: '「しんでしまう」的口語縮約是什麼？', a: '「死んじゃう」（でしまう → じゃう）。' },
  ],
};

// T47：歷史音檔 URL 也是進度 id，換聲線時沿用 URL 並升版音檔快取。
// 原始課程槽位維持穩定；只有這個公開入口輸出使用者保留的八位聲線。
const voiceReplacements = {
  zundamon: 'tsumugi',
  miko: 'hau',
  nana: 'zunko',
  'chuugoku-usagi': 'sayo',
};
/** @param {Line | VocabItem | Quote} line */
function selectVoice(line) {
  line.voice =
    voiceReplacements[
      /** @type {keyof typeof voiceReplacements} */ (line.voice)
    ] ?? line.voice;
}
for (const lesson of [
  day1,
  day2,
  day3,
  day4,
  day5,
  day6,
  day7,
  day8,
  day9,
  day10,
  day11,
  day12,
  day13,
  day14,
  day15,
  day16,
  day17,
  day18,
  day19,
  day20,
  day21,
  day22,
  day23,
  day24,
  day25,
  spoken,
  quotes,
]) {
  const dialogueVoices = lesson.dialogue.map(line => line.voice);
  for (const line of [
    ...lesson.vocab,
    ...lesson.grammar.flatMap((g) => g.examples),
    ...lesson.dialogue,
    ...(lesson.quotes ?? []),
  ])
    selectVoice(line);
  // 被淘汰的聲線若原本與其替代聲線同場，保留兩位不同說話者。
  if (new Set(dialogueVoices).size > 1 && new Set(lesson.dialogue.map(line => line.voice)).size === 1) {
    lesson.dialogue.forEach((line, i) => {
      if (dialogueVoices[i] in voiceReplacements) line.voice = 'neko-vy';
    });
  }
}
// 男聲僅用於名句；幼年、吉祥物、多人與未指定說話者的句子保留女聲。
const maleCharacters =
  /安西先生|ケンシロウ|碇シンジ|ルフィ|夜神月|うずまきナルト|煉獄杏寿郎|岸辺露伴|空条承太郎|DIO|羽山秋人|キョン|ギルベルト|花子くん|水篠旬|エルヴィン|エレン|五条悟|オールマイト|緑谷出久|シャア|孫悟空|ムスカ|王様|桜木花道|カミナ|レントン|アイゼン|ザイン|デンケン|リヴァイ|ミケ|ナイトアイ|相澤消太|トゥワイス|エンデヴァー|ランバ・ラル|ジオン兵|ブチャラティ|スピードワゴン|ラオウ/;
const commandingCharacters =
  /安西先生|ケンシロウ|煉獄杏寿郎|空条承太郎|DIO|エルヴィン|オールマイト|シャア|ムスカ|王様|カミナ|アイゼン|デンケン|相澤消太|エンデヴァー|ランバ・ラル|ラオウ/;
// T48：同一角色固定同一位配音；這是教學編排，不模仿原作表演。
const reflectiveCharacters = /夜神月|羽山秋人|キョン|ギルベルト|水篠旬|五条悟|リヴァイ/;
for (const quote of quotes.quotes ?? []) {
  if (maleCharacters.test(quote.source))
    quote.voice = commandingCharacters.test(quote.source)
      ? 'ryusei'
      : reflectiveCharacters.test(quote.source)
        ? 'saehaku'
        : 'nemo2';
}

import { crossSentenceLessons } from './cross-sentence-lessons.mjs';

/** @type {Stage[]} */
export const stages = [
  { id: 'stage-0', title: '第 0 階段：N5 復健', lessons: [day1, day2, day3, day4, day5, day6, day7, day8, day9, day10, day11, day12, day13, day14, day15, day16, day17, day18, day19, day20, day21, day22, day23, day24, day25] },
  { id: 'stage-1', title: '第 1 階段：動漫／遊戲通用聽解（180課）', lessons: [day26, day27, day28, day29, day30, day31, day32, day33, day34, day35, day36, day37, day38, day39, day40, day41, day42, day43, day44, day45, day46, day47, day48, day49, day50, day51, day52, day53, day54, day55, day56, day57, day58, day59, day60, day61, day62, day63, day64, day65, day66, day67, day68, day69, day70, day71, day72, day73, day74, day75, day76, day77, day78, day79, day80, day81, day82, day83, day84, day85, day86, day87, day88, day89, day90, day91, day92, day93, day94, day95, day96, day97, day98, day99, day100, day101, day102, day103, day104, day105, day106, day107, day108, day109, day110, day111, day112, day113, day114, day115, day116, day117, day118, day119, day120, day121, day122, day123, day124, day125, day126, day127, day128, day129, day130, day131, day132, day133, day134, day135, day136, day137, day138, day139, day140, day141, day142, day143, day144, day145, day146, day147, day148, day149, day150, day151, day152, day153, day154, day155, day156, day157, day158, day159, day160, day161, day162, day163, day164, day165, day166, day167, day168, day169, day170, day171, day172, day173, day174, day175, day176, day177, day178, day179, day180, day181, day182, day183, day184, day185, day186, day187, day188, day189, day190, day191, day192, day193, day194, day195, day196, day197, day198, day199, day200, day201, day202, day203, day204, day205] },
  { id: 'stage-2', title: '第 2 階段：口語與動畫日文', lessons: [...buildAnimeLessons(quotes.quotes ?? []), spoken, quotes, ...crossSentenceLessons] },
  { id: 'stage-3', title: '第 3 階段：N3 到 N1', lessons: [] },
];

// 遊戲角色區保持獨立，既有課程／FSRS／聽寫識別碼不變。
export { gameCharacterStudy } from "./game-character-study.mjs";

export { gameMeaningDistractors } from './game-character-questions.mjs';

export { genshinActionCoverage } from './genshin-action-coverage.mjs';
export { genshinSupplement } from './genshin-supplement.mjs';

export {
  generalListeningRoadmap,
  generalListeningGroupTitle,
  GENERAL_LISTENING_GROUP_SIZE,
} from './general-listening.mjs';

// T121: browser builds project this entry into lazy payloads; Node tools retain the eager API.
import { createCurriculumIndex } from '../lib/curriculum-index.mjs';
import { createStudyCatalog } from '../lib/catalog-build.mjs';
import { gameCharacterStudy as games } from './game-character-study.mjs';
import { genshinActionCoverage as actionCoverage } from './genshin-action-coverage.mjs';
import { genshinSupplement as supplements } from './genshin-supplement.mjs';
import { allAudioPaths, lessonAudioPaths } from '../lib/offline.mjs';
export const curriculumSummary = createCurriculumIndex(stages, games);
export const curriculumRoutes = stages.map(({ id, title, lessons }) => ({
  id,
  title,
  lessons: lessons.map(({ id, title }) => ({ id, title })),
}));
/** @param {string} id */
export async function loadLesson(id) {
  return stages.flatMap((s) => s.lessons).find((l) => l.id === id);
}
/** @param {string} id */
export async function loadCategory(id) {
  return createStudyCatalog(stages, games)[id];
}
export async function loadGameData() {
  return {
    gameCharacterStudy: games,
    genshinActionCoverage: actionCoverage,
    genshinSupplement: supplements,
  };
}
/** @param {string} id */
export async function loadStageAudioPaths(id) {
  return allAudioPaths(stages.filter((s) => s.id === id));
}
export async function loadAllAudioPaths() {
  return allAudioPaths(
    stages,
    games.flatMap((g) =>
      g.characters.flatMap((c) =>
        c.lines.filter((l) => l.audioReady !== false).map((l) => l.audio),
      ),
    ),
  );
}
/** @param {string} id */
export async function loadLessonAudioPaths(id) {
  const lesson = await loadLesson(id);
  return lesson ? lessonAudioPaths(lesson) : [];
}
