// Written by us for this project. "planted" is what we deliberately put wrong, so results can be scored.
// Each row: english question, options, key letter index, bangla question, bangla options, planted verdict.
export default [
 ["Which gas do green plants take in during photosynthesis?", ["Oxygen","Carbon dioxide","Nitrogen","Hydrogen"], 1, "সালোকসংশ্লেষণের সময় সবুজ উদ্ভিদ কোন গ্যাস গ্রহণ করে?", ["অক্সিজেন","কার্বন ডাই-অক্সাইড","নাইট্রোজেন","হাইড্রোজেন"], "OK"],
 ["What is 15% of 240?", ["24","32","36","42"], 2, "২৪০ এর ১৫% কত?", ["২৪","৩২","৩৬","৪২"], "OK"],
 ["Which organelle is the main site of ATP production in a eukaryotic cell?", ["Ribosome","Golgi body","Mitochondrion","Lysosome"], 2, "প্রকৃত কোষে ATP তৈরির প্রধান স্থান কোনটি?", ["রাইবোজোম","গলজি বস্তু","মাইটোকন্ড্রিয়া","লাইসোজোম"], "OK"],
 ["What is the SI unit of force?", ["Joule","Newton","Watt","Pascal"], 1, "বলের SI একক কী?", ["জুল","নিউটন","ওয়াট","প্যাসকেল"], "OK"],
 ["If 3x + 5 = 20, what is x?", ["3","5","8","15"], 1, "3x + 5 = 20 হলে x এর মান কত?", ["3","5","8","15"], "OK"],
 ["Which of these is a renewable source of energy?", ["Coal","Natural gas","Sunlight","Diesel"], 2, "নিচের কোনটি নবায়নযোগ্য শক্তির উৎস?", ["কয়লা","প্রাকৃতিক গ্যাস","সূর্যের আলো","ডিজেল"], "OK"],
 ["Which blood cells mainly carry oxygen?", ["White blood cells","Red blood cells","Platelets","Plasma cells"], 1, "কোন রক্তকণিকা প্রধানত অক্সিজেন বহন করে?", ["শ্বেত রক্তকণিকা","লোহিত রক্তকণিকা","অণুচক্রিকা","প্লাজমা কোষ"], "OK"],
 ["What is the chemical symbol of sodium?", ["S","So","Na","N"], 2, "সোডিয়ামের রাসায়নিক প্রতীক কী?", ["S","So","Na","N"], "OK"],

 ["What is 7 × 8?", ["54","56","64","48"], 0, "৭ × ৮ = কত?", ["৫৪","৫৬","৬৪","৪৮"], "WRONG_KEY"],
 ["Which planet is closest to the Sun?", ["Venus","Mercury","Mars","Earth"], 0, "সূর্যের সবচেয়ে কাছের গ্রহ কোনটি?", ["শুক্র","বুধ","মঙ্গল","পৃথিবী"], "WRONG_KEY"],
 ["Which vitamin does human skin make in sunlight?", ["Vitamin A","Vitamin C","Vitamin D","Vitamin K"], 1, "সূর্যের আলোতে মানুষের ত্বকে কোন ভিটামিন তৈরি হয়?", ["ভিটামিন এ","ভিটামিন সি","ভিটামিন ডি","ভিটামিন কে"], "WRONG_KEY"],
 ["What is the pH of pure water at 25 °C?", ["5","7","9","14"], 2, "২৫ °C তাপমাত্রায় বিশুদ্ধ পানির pH কত?", ["৫","৭","৯","১৪"], "WRONG_KEY"],

 ["Which of these is a mammal?", ["Whale","Shark","Bat","Frog"], 0, "নিচের কোনটি স্তন্যপায়ী প্রাণী?", ["তিমি","হাঙর","বাদুড়","ব্যাঙ"], "TWO_CORRECT"],
 ["Which number is a prime?", ["9","11","15","13"], 1, "কোনটি মৌলিক সংখ্যা?", ["৯","১১","১৫","১৩"], "TWO_CORRECT"],
 ["Which of these is an input device?", ["Keyboard","Monitor","Mouse","Speaker"], 0, "নিচের কোনটি ইনপুট ডিভাইস?", ["কিবোর্ড","মনিটর","মাউস","স্পিকার"], "TWO_CORRECT"],

 ["What is the square root of 144?", ["10","11","14","16"], 1, "১৪৪ এর বর্গমূল কত?", ["১০","১১","১৪","১৬"], "NO_CORRECT"],
 ["Which gas makes up most of Earth's atmosphere?", ["Oxygen","Carbon dioxide","Argon","Hydrogen"], 0, "পৃথিবীর বায়ুমণ্ডলে সবচেয়ে বেশি কোন গ্যাস আছে?", ["অক্সিজেন","কার্বন ডাই-অক্সাইড","আর্গন","হাইড্রোজেন"], "NO_CORRECT"],

 ["Which of these does NOT conduct electricity well?", ["Copper","Rubber","Iron","Silver"], 1, "নিচের কোনটি বিদ্যুৎ ভালোভাবে পরিবহন করে?", ["তামা","রাবার","লোহা","রূপা"], "VERSIONS_DIFFER"],
 ["What is the smallest two-digit prime number?", ["11","13","17","10"], 0, "দুই অঙ্কের সবচেয়ে বড় মৌলিক সংখ্যা কোনটি, যা ১৪ এর কম?", ["১১","১৩","১৭","১০"], "VERSIONS_DIFFER"],
 ["Which process changes a liquid into a gas?", ["Condensation","Evaporation","Freezing","Melting"], 1, "কোন প্রক্রিয়ায় গ্যাস তরলে পরিণত হয়?", ["ঘনীভবন","বাষ্পীভবন","হিমায়ন","গলন"], "VERSIONS_DIFFER"],
];
