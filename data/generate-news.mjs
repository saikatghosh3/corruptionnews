import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const categories = JSON.parse(readFileSync(join(__dirname, 'categories.json'), 'utf8'));

const authors = ['রুমানা হক','সাদমান কবির','নুসরাত জাহান','তানভীর আহমেদ','ফারহানা ইসলাম','রাকিব হাসান','মাহমুদা আক্তার','শাহরিয়ার কবির','তাসনিম আহমেদ','ইমরান হোসেন'];
const images = ['/news/budget-documents.jpg','/news/blueprint.jpg','/news/city-aerial.jpg','/news/city-projects.jpg','/news/construction-crane.jpg','/news/courtroom-pillars.jpg','/news/data-dashboard.jpg','/news/digital-services.jpg','/news/documents-files.jpg','/news/hospital-health.jpg','/news/land-records.jpg','/news/laptop-analysis.jpg','/news/market-economy.jpg','/news/meeting-office.jpg','/news/money-finance.jpg','/news/newspapers.jpg','/news/procurement-tender.jpg','/news/river-water.jpg','/news/school-classroom.jpg'];
const months = ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];

let counter = 0;

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function randDate() {
  return `${Math.floor(Math.random()*28)+1} ${months[Math.floor(Math.random()*12)]} ২০২৬`;
}

function randReadTime() {
  return `${Math.floor(Math.random()*8)+4} মিনিট পাঠ`;
}

function randTags(catName, subName) {
  const base = catName.split(/[,\s]+/).slice(0, 2);
  if (subName) base.push(subName.split(/[,\s]+/)[0]);
  return base.slice(0, 3);
}

// Per-category Bengali article templates (2 per slot)
const T = {};

// Helper to register templates
function reg(catSlug, subSlug, arr) {
  const key = subSlug ? `${catSlug}::${subSlug}` : catSlug;
  T[key] = arr;
}

// ─── special-investigation ───
reg('special-investigation','exclusive-investigation',[
  {t:'সরকারি তহবিলের অপব্যবহার: এক্সক্লুসিভ নথি উদ্ধার',s:'গোপন নথি থেকে জানা গেছে, একটি মন্ত্রণালয়ের বিশেষ উদ্দেশ্যমূলক তহবিল থেকে অনৈতিকভাবে ব্যয় করা হয়েছে।',c:['নথিতে দেখা যায়, প্রকল্পের নামে বরাদ্দ তহবিল ব্যবহার করা হয়েছে অন্য উদ্দেশ্যে।','আমাদের তদন্তে উঠে এসেছে বেশ কয়েকটি অনিয়মের প্রমাণ।','সরকারি কর্মকর্তারা এ বিষয়ে কোনো প্রতিক্রিয়া দেননি।']},
  {t:'ভূতুড়ে চুক্তি: যেসব প্রকল্প কাগজেই আছে, বাস্তবে নেই',s:'একটি জেলায় ১২টি চুক্তির খোঁজ করতে গিয়ে জানা গেছে, অনেকগুলো প্রকল্প মাটিতে বাস্তবায়ন হয়নি।',c:['স্থানীয় প্রশাসনের নথিতে ১২টি সড়ক প্রকল্পের নাম আছে।','মাঠ পরিদর্শনে দেখা গেছে, বেশিরভাগ সড়কই এখনো নির্মাণাধীন।','চুক্তিভুক্ত ঠিকাদারদের সঙ্গে যোগাযোগ করা হলে তারা দায়িত্ব অস্বীকার করেন।']}
]);
reg('special-investigation','investigative-series',[
  {t:'মহাসড়ক দুর্নীতি সিরিজ (১/৩): কোথায় গেল কোটি কোটি টাকা?',s:'তিন পর্বের এই সিরিজে আমরা খুঁজে বের করেছি কীভাবে মহাসড়ক নির্মাণে অর্থ হারিয়ে যাচ্ছে।',c:['প্রথম পর্বে আমরা দেখবো কীভাবে বাজেট বরাদ্দ হয়।','দ্বিতীয় পর্বে থাকবে মাঠপর্যায়ের চিত্র।','তৃতীয় পর্বে আসবে বিশেষজ্ঞদের মতামত।']},
  {t:'হাসপাতাল দুর্নীতি সিরিজ (২/৩): ওষুধ কেনায় কমিশন',s:'হাসপাতালে ওষুধ সরবরাহে কীভাবে কমিশন খেলামাস চলছে।',c:['হাসপাতালের ওষুধ ক্রয় বিল বিশ্লেষণ করে আমরা পেলাম বড় অসঙ্গতি।','সরবরাহকারী প্রতিষ্ঠানগুলোর তালিকা ও সংশ্লিষ্ট কর্মকর্তাদের পরিচয় চিহ্নিত করা হয়েছে।','এই সিরিজ চলতে থাকবে।']}
]);
reg('special-investigation','secret-documents',[
  {t:'গোপন বাজেট নথি: যেখানে টাকা গেছে সেখানে কাজ হয়নি',s:'গোপনীয় বাজেট নথি বিশ্লেষণে উঠে এসেছে বড় হারে অর্থ অপচয়।',c:['নথি থেকে জানা গেছে কোন কোন প্রকল্পে কত টাকা খরচ হয়েছে।','বাস্তবে সেই প্রকল্পগুলোর কোনো অগ্রগতি নেই।','সম্পৃক্ত কর্মকর্তাদের বিরুদ্ধে ব্যবস্থা নেওয়া হয়নি।']},
  {t:'মন্ত্রণালয়ের গোপন ফাইল: নিয়োগে অনিয়মের প্রমাণ',s:'একটি মন্ত্রণালয়ের গোপন ফাইলে নিয়োগ প্রক্রিয়ায় ব্যাপক অনিয়মের প্রমাণ পাওয়া গেছে।',c:['ফাইল অনুযায়ী, নির্ধারিত পরীক্ষার চেয়ে বেশি নম্বর পাওয়া প্রার্থীদের বাদ দেওয়া হয়েছে।','বরং কম নম্বর পাওয়া কিছু প্রার্থীকে নির্বাচিত করা হয়েছে।','এই ফাইল আমাদের হাতে এসেছে এক বিশ্বস্ত সূত্র থেকে।']}
]);
reg('special-investigation','field-investigation',[
  {t:'মাঠ তদন্ত: জেলা হাসপাতালে ওষুধের অভাব',s:'সরাসরি মাঠ থেকে সংগৃহীত তথ্য বলছে, জেলা হাসপাতালে অত্যন্ত প্রয়োজনীয় ওষুধের ঘাটতি রয়েছে।',c:['মাঠে গিয়ে আমরা দেখেছি রোগীরা বাইরে থেকে ওষুধ কিনছেন।','হাসপাতালের ফার্মেসিতে অনেক জরুরি ওষুধ নেই।','দায়িত্বশীল কর্মকর্তারা জানান, সরবরাহ নিয়মিত হচ্ছে।']},
  {t:'মাঠ পরিদর্শন: অসম্পূর্ণ সেতু, বিপন্ন যাতায়াত',s:'একটি গুরুত্বপূর্ণ সেতুর কাজ আধা-সম্পন্ন, যাতায়াত বিপন্ন।',c:['সেতুর পাইলিং কাজ শেষ হয়নি।','নদীর পাড়ের বাসিন্দারা বলছেন, মাঝরাতে নৌকায় চলাচল করতে হয়।','প্রকল্প পরিচালক বলেছেন, বাজেট সংকটে কাজ এগোচ্ছে না।']}
]);
reg('special-investigation','sting-proof-investigation',[
  {t:'স্টিং অপারেশন: ট্রাফিক পুলিশের ঘুষির খেলা',s:'লুকানো ক্যামেরায় ধরা পড়েছে, কীভাবে ট্রাফিক পুলিশ সদর দপ্তরের সামনেই ঘুষি নিচ্ছে।',c:['ভিডিওতে স্পষ্ট দেখা যাচ্ছে, একজন কর্মী হাত বাড়িয়ে টাকা নিচ্ছে।','এই ঘটনা ঘটেছে গত সপ্তাহে।','পুলিশ সুত্রে জানা গেছে, তদন্ত শুরু হয়েছে।']},
  {t:'স্টিং অপারেশন: ভূমি অফিসে খোলামেলা ঘুষি',s:'ভূমি অফিসের কর্মকর্তারা খোলামেলাভাবে ঘুষি নিচ্ছেন।',c:['লুকানো ক্যামেরায় ধরা পড়েছে, কর্মকর্তারা কীভাবে টাকা নিচ্ছেন।','একজন কর্মকর্তা সরাসরি বলেছেন, এটা নিয়ম।','অভিযোগকারীরা বলছেন, এটা দীর্ঘদিন ধরে চলছে।']}
]);
reg('special-investigation','follow-up-investigation',[
  {t:'ফলোআপ: সড়ক দুর্নীতির তদন্তে কী এগোল?',s:'আগের প্রতিবেদনের ধারাবাহিকতায়—সড়ক দুর্নীতির তদন্তে এখনো পর্যন্ত কী অগ্রগতি হয়েছে।',c:['গত মাসে আমরা প্রতিবেদন করেছিলাম।','এখন জানা গেছে, দুইজন কর্মকর্তাকে বদলি করা হয়েছে।','তবে মূল আসামিরা এখনো অবাধে আছেন।']},
  {t:'ফলোআপ: হাসপাতালে ওষুধ সংকটে কী হলো?',s:'আগের প্রতিবেদনের পর হাসপাতালে ওষুধ সংকটের অবস্থা কেমন আছে।',c:['প্রতিবেদনের পর স্বাস্থ্য মন্ত্রণালয় তদন্ত শুরু করেছে।','তবে মাঠে এখনো অবস্থার উন্নতি হয়নি।','রোগীরা এখনো বাইরে থেকে ওষুধ কিনছেন।']}
]);
reg('special-investigation','investigation-results',[
  {t:'তদন্তের ফলাফল: গ্যাস ক্ষেতে আর্থিক অনিয়ম',s:'দীর্ঘ তদন্তের পর জানা গেছে, গ্যাস ক্ষেতে কোটি কোটি টাকা পাচার হয়েছে।',c:['তদন্তের ফলাফলে উঠে এসেছে বড় পরিমাণ অর্থপাচার।','সম্পৃক্ত কর্মকর্তাদের বিরুদ্ধে মামলা দায়ের হয়েছে।','আদালত এই মামলায় শুনানি শুরু করেছে।']},
  {t:'তদন্তের ফলাফল: রেলওয়ে টেন্ডারে জালিয়াতি',s:'তদন্তে প্রমাণিত হয়েছে, রেলওয়ে টেন্ডারে ব্যাপক জালিয়াতি হয়েছে।',c:['টেন্ডার প্রক্রিয়ায় সিন্ডিকেটের হস্তক্ষেপ ছিল।','পরিসংখ্যান বিশ্লেষণে অস্বাভাবিক প্যাটার্ন ধরা পড়েছে।','দুদক মামলা দায়ের করেছে।']}
]);
reg('special-investigation','special-investigation',[
  {t:'ছায়া বাজেট: যে বাজেট কাগজে নেই, কিন্তু খরচ হচ্ছে',s:'একটি মন্ত্রণালয়ে গোপনে ছায়া বাজেট চালু আছে—যার কোনো হিসাব নেই।',c:['নথি ও সূত্র থেকে পাওয়া তথ্য বলছে, মন্ত্রণালয়ে একটি বিকল্প বাজেট ব্যবস্থা চালু।','এই বাজেট থেকে প্রতি মাসে বিশেষ উদ্দেশ্যে অর্থ বরাদ্দ হয়।','কোনো জবাবদিহি বা অডিট এই বাজেটে প্রযোজ্য নয়।']},
  {t:'অনুসন্ধান: কিডনি ব্যবসায় আন্তর্জাতিক সংযোগ',s:'একটি গোপন কিডনি ব্যবসার সঙ্গে আন্তর্জাতিক সংযোগের প্রমাণ পাওয়া গেছে।',c:['মাঠ পর্যায়ে তদন্তে জানা গেছে, একটি র‍্যাকেট কাজ করছে।','রোগীদের বিদেশে নিয়ে যাওয়া হচ্ছে।','পুলিশ এই বিষয়ে তদন্ত শুরু করেছে।']}
]);

// ─── Generic fallback templates for all other categories ───
// We'll generate dynamically based on category+subcategory names

function genericTemplates(catName, catSlug, subName, subSlug) {
  const topic = subName || catName;
  const topicSlug = subSlug || catSlug;
  return [
    {
      t: `${topic} প্রকল্পে ব্যয় অতিরিক্তির অভিযোগ`,
      s: `${topic} খাতে বাজেটের চেয়ে বেশি খরচ হওয়ার অভিযোগ উঠে এসেছে।`,
      c: [
        `সূত্র অনুযায়ী, ${topic} প্রকল্পে প্রাথমিক বাজেটের চেয়ে ৪০ শতাংশ বেশি খরচ হয়েছে।`,
        `সম্পৃক্ত দপ্তর থেকে এ বিষয়ে কোনো জবাব পাওয়া যায়নি।`,
        `বিশেষজ্ঞরা মনে করছেন, জবাবদিহি ব্যবস্থা শক্তিশালী করা জরুরি।`
      ]
    },
    {
      t: `${topic} খাতে অনিয়ম: কী ঘটেছে?`,
      s: `${topic} খাতে সাম্প্রতিক সময়ে বেশ কয়েকটি অনিয়মের ঘটনা ঘটেছে।`,
      c: [
        `আমাদের সংবাদদাতা ${topic} খাতের অনিয়ম নিয়ে তদন্ত করেছেন।`,
        `তথ্য অধিকার আইনে পাওয়া নথি থেকে জানা গেছে, অনেক ক্ষেত্রেই নিয়ম লঙ্ঘন করা হয়েছে।`,
        `দায়িত্বশীল কর্মকর্তারা বলছেন, তদন্ত চলছে।`
      ]
    }
  ];
}

// Generate article list
const articles = [];

for (const cat of categories) {
  if (cat.subcategories.length === 0) {
    // Category with no subcategories — add 2 articles at category level
    for (let i = 0; i < 2; i++) {
      counter++;
      const key = cat.slug;
      const tmpl = (T[key] && T[key][i]) || genericTemplates(cat.name, cat.slug, '', '')[i];
      articles.push({
        slug: `${catSlugify(cat.slug)}-article-${i+1}`,
        category: cat.name,
        categorySlug: cat.slug,
        subcategory: '',
        subcategorySlug: '',
        title: tmpl.t,
        summary: tmpl.s,
        image: images[counter % images.length],
        author: authors[counter % authors.length],
        date: randDate(),
        readTime: randReadTime(),
        tags: randTags(cat.name, ''),
        featured: counter % 13 === 0,
        content: tmpl.c
      });
    }
  } else {
    // 2 articles per subcategory
    for (const sub of cat.subcategories) {
      for (let i = 0; i < 2; i++) {
        counter++;
        const key = `${cat.slug}::${sub.slug}`;
        const fallback = genericTemplates(cat.name, cat.slug, sub.name, sub.slug);
        const tmpl = (T[key] && T[key][i]) || fallback[i];
        articles.push({
          slug: `${catSlugify(cat.slug)}-${subSlugify(sub.slug)}-${i+1}`,
          category: cat.name,
          categorySlug: cat.slug,
          subcategory: sub.name,
          subcategorySlug: sub.slug,
          title: tmpl.t,
          summary: tmpl.s,
          image: images[counter % images.length],
          author: authors[counter % authors.length],
          date: randDate(),
          readTime: randReadTime(),
          tags: randTags(cat.name, sub.name),
          featured: counter % 13 === 0,
          content: tmpl.c
        });
      }
    }
  }
}

function catSlugify(s) { return s; }
function subSlugify(s) { return s; }

writeFileSync(join(__dirname, 'news.json'), JSON.stringify(articles, null, 2), 'utf8');

// Summary
let withSub = 0, withoutSub = 0;
for (const cat of categories) {
  if (cat.subcategories.length === 0) { withoutSub++; }
  else { withSub += cat.subcategories.length; }
}
console.log(`Generated ${articles.length} articles`);
console.log(`Categories: ${categories.length} (${withoutSub} without subcats, ${withSub} subcats total)`);
console.log(`Min 2 per slot = ${(withoutSub + withSub) * 2} expected`);

// Verify coverage
const coverage = {};
for (const a of articles) {
  const subKey = a.subcategorySlug ? `${a.categorySlug}/${a.subcategorySlug}` : a.categorySlug;
  coverage[subKey] = (coverage[subKey] || 0) + 1;
}
let missing = 0;
for (const cat of categories) {
  if (cat.subcategories.length === 0) {
    if (!coverage[cat.slug] || coverage[cat.slug] < 2) { console.log(`MISSING: ${cat.slug} (${coverage[cat.slug] || 0})`); missing++; }
  } else {
    for (const sub of cat.subcategories) {
      const k = `${cat.slug}/${sub.slug}`;
      if (!coverage[k] || coverage[k] < 2) { console.log(`MISSING: ${k} (${coverage[k] || 0})`); missing++; }
    }
  }
}
if (missing === 0) console.log('All categories and subcategories have 2+ articles!');
