// The guide's content: reading plan, chapter explanations, the questions, guided prayers.
// Bible text itself lives in bible/*.json (Berean Standard Bible, public domain).

// First verse of the second half of each chapter
const SPLIT={
  Mark:[21,13,20,21,21,30,24,22,30,32,20,28,24,43,21,9],
  John:[29,13,22,27,19,41,25,31,24,22,38,20,21,15,18,16,20,28,17,19,15]};

// what happens | what it meant to them | what it shows | read with it | a question for you | key verse
const CH={
Mark:[
["John the Baptist prepares the way. Jesus is baptised, calls four fishermen, drives out a spirit and heals the sick.","Israel had waited centuries for God to come and rule. A man with leprosy had to live apart from everyone, and Jesus touched him.","God’s kingdom has arrived. The answer it asks for is to repent and believe.",["Isaiah 40:3"],"The fishermen left their nets at once. What would you find hardest to put down?",15],
["Four friends lower a paralysed man through a roof. Jesus forgives him, then heals him. He eats with tax collectors.","The scribes believed only God can forgive sins, so they heard a claim to be God. Tax collectors were hated for working with Rome.","Jesus claims an authority that belongs to God alone, and he uses it for people who know they need it.",["Daniel 7:13-14"],"The friends would not give up at a blocked door. Who could you carry to Jesus in prayer?",17],
["Jesus heals on the Sabbath, chooses twelve disciples and is accused of working for the devil.","Healing on the rest day looked like breaking God’s law. The leaders began planning to kill him over it.","He is stronger than the evil that holds people. His family is whoever does God’s will.",["Isaiah 49:24-25"],"Even his own family misread him. Where has being misunderstood kept you from doing good?",35],
["The story of the sower and the seeds. Then Jesus stills a storm with a few words.","Farmers scattered seed by hand, so some always fell on paths and rock. In the Old Testament only God commands the sea.","The same word lands differently in different hearts. The one telling the story also rules the storm.",["Psalm 107:28-30"],"Path, rock, thorns or good soil: which one is your heart this week, and what makes it so?",20],
["He frees a tormented man, heals a woman who had bled for twelve years and raises a girl of twelve.","Under the law the woman’s bleeding made her unclean, and anyone she touched. She expected anger. He called her daughter.","Nobody is too unclean or too far gone for him.",["Leviticus 15:25-27"],"The woman came in fear and told him the whole truth. What would the whole truth be from you?",34],
["His home town rejects him. John the Baptist is killed. Jesus feeds five thousand and walks on the water.","The crowd was like sheep without a shepherd. Bread in a lonely place recalled the manna God gave in the desert.","He is the shepherd who provides, and he starts with the little that people have.",["Exodus 16:11-15","Psalm 23:1-6"],"He told tired disciples to come away and rest. When did you last let yourself do that?",31],
["He clashes with religious leaders over hand washing. He heals a foreign woman’s daughter and a deaf man.","The washing was a tradition of the elders, added on top of the law. Keeping it marked you as clean.","Evil comes out of the heart, not in through food. Outward religion cannot fix that.",["Isaiah 29:13"],"Which of your habits is for God, and which is for how it looks?",20],
["He feeds four thousand. Peter says, “You are the Christ.” Jesus says he must suffer, die and rise.","People hoped for a Christ who would win. A cross was how Rome executed rebels and slaves.","You cannot have the Christ without the cross. Following him means carrying one.",["Isaiah 53:3-6"],"“Who do you say I am?” Answer it in your own words, not the ones you were taught.",35],
["Three disciples see his glory on a mountain. Below, he frees a boy the disciples could not help.","Moses and Elijah stood for the Law and the Prophets. The voice says to listen to Jesus.","Honest, mixed faith is enough to bring to him.",["Malachi 4:5-6"],"The father prayed, “I do believe; help my unbelief!” Where do you need to pray exactly that?",24],
["He teaches on marriage and children. The rich man walks away. Blind Bartimaeus gets up and follows.","Riches were often taken as a sign of God’s favour, so the disciples were shocked that wealth could get in the way.","Greatness is serving. He gives his life as a ransom for many.",["Isaiah 53:10-12"],"Jesus asked Bartimaeus, “What do you want Me to do for you?” What is your honest answer?",45],
["He rides into Jerusalem on a colt and drives the traders out of the temple.","Zechariah had promised a king on a donkey. The temple was meant to be a house of prayer for all nations.","He is king, and he judges religion that is busy but empty.",["Zechariah 9:9","Isaiah 56:7","Jeremiah 7:11"],"The fig tree had leaves but no fruit. Where are you busy without fruit?",24],
["The leaders try to trap him over taxes and the resurrection. A poor widow gives everything.","“Hear, O Israel” is Israel’s best-known statement of faith. Jesus joins love of neighbour to it.","Love God with everything you have, and your neighbour as yourself.",["Deuteronomy 6:4-5","Leviticus 19:18"],"Heart, soul, mind, strength: which one do you hold back?",30],
["He foretells the fall of the temple, hard times for his followers and his return.","The temple was the centre of their world. Rome destroyed it in AD 70.","Nobody knows the day. The task is to stay awake, not to work out dates.",["Daniel 7:13-14"],"If he came back this evening, what would you wish you had done today?",31],
["The last supper, the prayer in Gethsemane, the arrest, and Peter’s denial.","Passover remembered the lamb’s blood that saved Israel in Egypt. Jesus says the cup is his own blood.","He asks for another way, then obeys. His friends fail him and he goes on.",["Exodus 24:8","Zechariah 13:7"],"He prayed, “not what I will, but what You will.” What would you have to let go of to pray that?",36],
["Pilate condemns him. He is mocked, crucified and buried.","The curtain that tore had closed off the holiest place, where God’s presence was. The way in is open.","A Roman officer sees what the religious leaders missed: this man was the Son of God.",["Psalm 22:1-18"],"Jesus cried out that he was forsaken. What does it change that he has been there too?",39],
["The women find the tomb empty. A young man in white tells them he has risen.","In that culture a woman’s word carried little weight in court. Nobody inventing the story would choose them as witnesses.","He is risen. Now you have to respond.",["1 Corinthians 15:3-8"],"The message named Peter, the one who had denied him. What does that say to your own failures?",6]
],
John:[
["The Word was with God and was God, and became flesh. The first disciples come and see.","In Genesis God makes the world by speaking. John says that Word is a person, and he moved in among us.","Jesus is God, come as a man.",["Genesis 1:1-3"],"His first question is “What do you want?” How would you answer?",14],
["Water becomes wine at a wedding. Jesus drives the traders from the temple.","The jars held water for ceremonial washing. The temple was where people met God.","His body is the true temple. The old ways of getting clean give way to him.",["Psalm 69:9"],"Mary told the servants, “Do whatever He tells you.” What has he already told you that you have put off?",5],
["Nicodemus, a religious teacher, comes to Jesus at night.","Nicodemus had status and learning, and still had to start again. The bronze snake saved those who simply looked at it.","You must be born again. God loved the world enough to give his Son.",["Numbers 21:8-9"],"Nicodemus came at night. What about your faith do you keep in the dark?",16],
["A tired Jesus talks with a Samaritan woman at a well.","Jews did not associate with Samaritans. She had been through five husbands and came alone at noon.","He offers living water to an outsider, knowing everything about her.",["Jeremiah 2:13"],"What do you keep going back to that leaves you thirsty again?",14],
["He heals a man who had been disabled for 38 years, on the Sabbath.","Calling God his own Father meant making himself equal with God. That is why they wanted him dead.","The Father and the Son work as one, and Moses wrote about him.",["Deuteronomy 18:15"],"“Do you want to get well?” Is there something you have got used to that you should want healed?",24],
["He feeds five thousand. Then he says he is the bread, and many leave.","The crowd remembered manna and wanted a king who would keep feeding them.","He is the bread of life. He gives himself, not only gifts.",["Exodus 16:4"],"Peter stayed because he had nowhere better to go. Why do you stay?",35],
["He teaches at the Feast of Tabernacles and opinion splits.","The feast remembered Israel’s years in the desert. Later Jewish writings describe water being poured out at the temple each day.","He promises the Spirit, like rivers of living water.",["Isaiah 55:1"],"Whose opinion of Jesus shapes yours more than reading him for yourself does?",38],
["“I am the light of the world.” A long, sharp argument in the temple.","“I am” is the name God gave Moses. They understood him perfectly, and picked up stones.","The truth sets you free. He existed before Abraham.",["Exodus 3:14"],"What truth about yourself have you been avoiding that might set you free?",32],
["He gives sight to a man born blind. The leaders throw the man out.","People assumed that disability was a punishment for sin. Jesus says no.","Suffering is not always someone’s fault. The blind man sees, and the experts do not.",["Isaiah 35:5"],"The man said what he knew: “I was blind, but now I see!” What is your one sentence?",25],
["The good shepherd and his sheep.","Ezekiel had condemned Israel’s leaders as bad shepherds, and God promised to come and do it himself.","He knows his own and lays down his life for them.",["Ezekiel 34:11-16"],"Which voices have you been following that are not his?",11],
["Lazarus dies. Jesus weeps, then calls him out of the tomb.","Lazarus had been dead four days. There was no doubt left and no hope left.","He is the resurrection and the life, and he still stops to cry with his friends.",["Daniel 12:2"],"Martha said, “if You had been here…” Where would you say that to him?",25],
["Mary pours out costly perfume. Jesus enters Jerusalem and speaks of his death.","The perfume was worth 300 denarii, about a year’s wages.","A seed must die to bear fruit.",["Zechariah 9:9"],"What would it look like to give him something that costs you?",24],
["He washes the disciples’ feet and says one of them will betray him.","Washing feet was the work of a servant. He did it knowing Judas would leave to betray him.","Love one another as he loved you: low, practical and first.",["Philippians 2:5-8"],"Peter struggled to be served. Is it harder for you to help, or to be helped?",34],
["He comforts his friends on the night before he dies.","They were losing the one they had left everything for. He promises them a helper who will stay.","He is the way, the truth and the life. To see him is to see the Father.",["Ezekiel 36:26-27"],"“Do not let your hearts be troubled.” What is troubling yours tonight?",27],
["The vine and the branches.","The Old Testament calls Israel God’s vineyard, one that grew sour grapes. Jesus says he is the true vine.","Stay connected to him. Apart from him you can do nothing.",["Isaiah 5:1-7"],"What actually keeps you connected on a bad day?",5],
["He warns them of trouble and promises the Spirit.","He tells them they will scatter within hours, and that their grief will turn to joy.","The Spirit will help. He has overcome the world.",["Romans 8:35-39"],"He promises both trouble and peace. Which of the two do you expect more?",33],
["He prays for himself, for his disciples, and for everyone who will believe later.","They heard him pray for them just before the arrest.","He wants his people to be one. If you believe, this prayer includes you.",["Hebrews 7:25"],"How does it land that Jesus prayed for you by description, in verse 20?",20],
["The arrest, the trial, and Peter’s denial.","Peter swung a sword, then denied Jesus to a servant girl. Pilate looked for a rival king.","His kingdom is not of this world, so it does not win the way kingdoms win.",["Isaiah 53:7"],"Where do you reach for the sword when he has not asked you to?",36],
["He is crucified and says, “It is finished.”","No bone of the Passover lamb was to be broken. The soldiers broke no bone of his.","The work of saving is complete. There is nothing left to add.",["Psalm 22:14-18","Exodus 12:46"],"What are you still trying to pay for that he has called finished?",30],
["Mary Magdalene meets him alive. Thomas doubts, then believes.","The disciples were behind locked doors, afraid. His first word to them was peace.","Doubt can be brought to Jesus. He came back for Thomas.",["1 Corinthians 15:3-8"],"Thomas said out loud what he needed. What is the doubt you have not said out loud?",31],
["Breakfast on the beach. He asks Peter three times, “Do you love Me?”","Peter had denied him three times beside a fire. Beside another fire he is asked three times, and trusted again.","Failure is not the end. There is still work for you to do.",["Luke 22:31-32"],"Peter asked about someone else’s path. Jesus said, “You follow Me!” Whose path do you compare yours with?",17]
]};
const BOOKNOTE={Mark:"Mark asks one question: who is Jesus? Chapters 1 to 8 show his power, 8 to 10 the road to the cross, and 11 to 16 his last week in Jerusalem.",
John:"John says why he wrote in 20:31: so that you may believe, and by believing have life. Chapters 1 to 12 show signs in public. Chapters 13 to 21 cover the last evening, the cross and the resurrection."};
const GAPS={"Mark 16":"Most Bibles mark verses 9 to 20 with a note, because the earliest manuscripts do not have them.",
"John 7":"Many Bibles bracket 7:53 to 8:11, because the earliest manuscripts do not have it.",
"John 8":"Many Bibles bracket 7:53 to 8:11, the woman caught in adultery, because the earliest manuscripts do not have it."};

// id, question, short answer, [practice, how, source label, source link], action [label, action, value], closing note
const Q=[
{id:"start",q:"I’m new. Where do I start?",a:"With Mark, 15 minutes a day, four days a week. Listen, say it back, do one thing, then pray in plain words.",
 p:[["Know the core claim","Christ died for our sins, was buried, and was raised on the third day (1 Corinthians 15:3–4). Everything else hangs on that."],
 ["Know what you are holding","66 books in most Protestant Bibles. The Old Testament comes before Jesus. The New Testament tells of him and the first churches."],
 ["Read a reference","Mark 1:15 means the book of Mark, chapter 1, verse 15. The numbers were added much later to help you find your place."],
 ["Know what a Gospel is","An account of Jesus’ life. There are four: Matthew, Mark, Luke and John."]],go:["Go to today’s reading","tab","today"]},
{id:"christian",q:"How does someone become a Christian?",a:"Jesus’ own summary was “Repent and believe in the gospel!” (Mark 1:15).",
 p:[["Repent","Turn from living your own way, and turn to God."],
 ["Believe","Trust Jesus, his death and his resurrection, rather than your own goodness (Romans 10:9; Ephesians 2:8–9)."],
 ["Be baptised and join a church","See Acts 2:38–42. Churches differ on when and how baptism happens and what it does, so ask the one you join."]],
 n:"You can tell God this in your own words. The Bible gives no set prayer for it. You can also keep reading and asking questions first."},
{id:"study",q:"How do I study the Bible?",a:"One whole book, slowly, from memory, with one thing to do. If you only do three of these ten, do 2, 5 and 9.",num:1,
 p:[["Pray first, one line","“Open my eyes that I may see wondrous things from Your law” (Psalm 119:18)."],
 ["Work through one whole book","Take it in order, in pieces big enough to follow the argument. Start with Mark.","Gordon Fee","https://eternitynews.com.au/in-depth/how-to-read-the-bible-for-all-its-worth/"],
 ["Ask what it says before what it means","Who is speaking, to whom, where, when and why? Add nothing and take nothing away.","Logos","https://www.logos.com/grow/how-to-inductive-bible-study/"],
 ["Ask what it meant to them first","A text cannot mean what it never could have meant to its first readers. Jeremiah 29:11 was written to exiles in Babylon, not as a career promise.","Gordon Fee","https://eternitynews.com.au/in-depth/how-to-read-the-bible-for-all-its-worth/"],
 ["Close the Bible and say it back","Tell it aloud in your own words, then check what you missed. Recall is one of the two strongest ways to learn. Highlighting is among the weakest.","Dunlosky","https://www.aft.org/sites/default/files/dunlosky_0.pdf"],
 ["Come back to it","Retell the same passage the next day, then a week later. That spacing is the other strong method.","Dunlosky","https://www.aft.org/sites/default/files/dunlosky_0.pdf"],
 ["Listen, and draw it","Listening works about as well as reading, so pause and replay. Then draw it in stick figures. In one set of studies people often recalled more than twice as many drawn words as written ones.","Waterloo","https://uwaterloo.ca/news/news/need-remember-something-better-draw-it-study-finds"],
 ["Let Scripture explain Scripture","Look up the related verses first, then a commentary. Never build a big belief on one obscure verse.","Enduring Word, free","https://enduringword.com/bible-commentary/"],
 ["Do one thing with it within a day","“Be doers of the word, and not hearers only” (James 1:22). Name the act, the person and the time."],
 ["Four days a week, and test it with someone","The people of Berea checked even Paul against the Scriptures, every day (Acts 17:11). A second person catches what you read into the text."]],go:["Do it with today’s reading","tab","today"]},
{id:"read",q:"What order do I read it in?",a:"Don’t start at Genesis and push through. Start with Jesus, then go wider.",num:1,
 p:[["Mark, then John","Mark is short and fast and shows what Jesus did. John shows who he said he was.","GotQuestions","https://www.gotquestions.org/start-reading-Bible.html"],
 ["Then Acts, Romans, Genesis and Exodus","This order is a suggestion. Add one psalm alongside."],
 ["Go through each book twice","First listen straight through for the story. Then go slowly, half a chapter at a time."],
 ["Leave the whole Bible in a year for later","It takes about 12 minutes a day and is a good goal, but speed is not understanding.","Crossway","https://www.crossway.org/articles/infographic-you-can-read-more-of-the-bible-than-you-think/"]],go:["Open the Bible at Mark 1","ref","Mark 1"]},
{id:"time",books:1,go:["Plan one book","plan",""],q:"How long should it take?",a:"The Bible sets no amount. Start with 15 minutes, at least four days a week.",
 bars:["What 1,019 American Bible users said they spend at a sitting, 2017",[["Under 15 minutes",17],["15 to 29 minutes",25],["30 to 44 minutes",29],["45 to 59 minutes",6],["1 hour or more",23]],"American Bible Society","https://1s712.americanbible.org/state-of-the-bible/stateofthebible/State_of_the_bible-2017.pdf"],
 p:[["Aim for four days","A survey of about 40,000 people found little difference at one to three days, and large differences at four or more. It shows a link, not a cause.","Lifeway","https://research.lifeway.com/?p=102134"],
 ["Same time, same place","No evidence turned up that one hour of the day beats another. The regular time is what helps."],
 ["Give it about two months","A habit took 66 days on average, anywhere from 18 to 254. Missing one day did little harm.","BPS","https://bps.org.uk/research-digest/how-form-habit"]]},
{id:"where",q:"Where is the best place?",a:"Alone, quiet, and the same spot each time. The place itself is not holy (John 4:21–24).",
 p:[["Shut the door","Jesus said to go into your room, shut the door and pray to your Father (Matthew 6:6). He went out early to a solitary place himself (Mark 1:35)."],
 ["Silence the phone","Use “do not disturb”. A phone nearby had a small negative effect, mostly on memory, across 22 studies.","Review","https://pmc.ncbi.nlm.nih.gov/articles/PMC10525686/"],
 ["No songs with words while you study","Lyrics slightly hurt memory compared with silence. Worship music fits better before or after.","Study","https://pmc.ncbi.nlm.nih.gov/articles/PMC10162369/"],
 ["Set it out the night before","Pen, paper and a charged phone. Fewer steps means fewer excuses."],
 ["Walk if sitting still does not work","A 20 to 30 minute prayer walk counts.","Desiring God","https://www.desiringgod.org/articles/private-prayer-walk"],
 ["Don’t wait for perfect conditions","Paul and Silas prayed and sang in prison (Acts 16:25)."]]},
{id:"pray",q:"How do I pray?",a:"Short, honest and often. The Bible measures prayer by trust and persistence, not by wording or length.",num:1,
 p:[["Use the Lord’s Prayer as an outline","Take one line, then say it in your own words about today (Matthew 6:9–13).","Luther and Keller","https://www.thegospelcoalition.org/article/tim-keller-on-prayer/"],
 ["Pray a psalm, line by line","Read a line, pray what it brings up, move on when you run dry. It is the best cure for saying the same old things.","Example","https://www.thegospelcoalition.org/blogs/justin-taylor/how-to-pray-a-psalm/"],
 ["Ask Luther’s four questions of a verse","What does it teach me? What can I thank God for? What must I confess? What do I ask? He wrote them for his barber in 1535.","Source","https://en.wikipedia.org/wiki/A_Simple_Way_to_Pray"],
 ["Say what is actually wrong","“Pour out your hearts before Him” (Psalm 62:8). Psalm 13 opens with a complaint and ends in trust. Anger and grief are allowed."],
 ["Ask plainly, with thanks","Philippians 4:6 puts requests and thanksgiving in one breath. Write down the date and what happened."],
 ["Be quiet and listen","Angus Buchan says to find a quiet place, even your car. Test anything you think you heard against Scripture.","Buchan","https://bible.com/reading-plans/3310-21-days-on-the-power-of-prayer-by-angus-buchan/day/11"]],go:["Pray with a guide","tab","pray"]},
{id:"wrong",q:"Can I pray wrongly?",a:"Clumsy words are not a problem. Holding on to a sin is.",
 p:[["Clumsy words: not a problem","The Spirit helps us in our weakness when we do not know how to pray (Romans 8:26)."],
 ["Sin you admit: not a barrier","The tax collector prayed one sentence and went home justified (Luke 18:13–14). See also 1 John 1:9."],
 ["Sin you are protecting: a barrier","“If I had cherished iniquity in my heart, the Lord would not have listened” (Psalm 66:18). The issue is holding on to it, not having sinned."],
 ["Performing: wrong","Jesus warns against praying to be seen and against empty, wordy prayers (Matthew 6:5–8)."]]},
{id:"no",q:"What if the answer is no?",a:"An unanswered request does not prove you prayed badly.",
 p:[["Paul was told no","He begged three times. The answer was “My grace is sufficient for you” (2 Corinthians 12:8–9)."],
 ["Jesus asked for another way","He prayed it honestly, and then obeyed (Mark 14:36)."],
 ["Be honest about what we don’t know","Why one person is healed and another is not, nobody can truthfully tell you. In a trial of 1,802 heart patients, prayer by strangers made no measurable difference. That measures people, not God.","Trial summary","https://www.aafp.org/afp/2006/0901/p824.html"]]},
{id:"meditate",q:"How do I meditate on it?",a:"Fill your mind with God’s words, don’t empty it. It is the step between studying a verse and praying it.",num:1,
 p:[["Pick one verse","Take it from the day’s reading."],
 ["Say it aloud slowly","Stress a different word each time. The Hebrew words carry the sense of murmuring and muttering.","Word study","https://search.biblegateway.com/resources/encyclopedia-of-the-bible/Meditation"],
 ["Put it in your own words, or draw it","If you cannot, go back to step 2."],
 ["Ask what it says to a problem you have now","Be specific. Name the problem."],
 ["Pray it back to God","One or two sentences is enough."],
 ["Carry it with you","Say it again at noon and at bedtime (Joshua 1:8; Psalm 1:2)."]],
 n:"When your mind wanders, go back to the words. That is part of the practice, not a failure. Christians disagree about repeated prayers. A safe test: is your mind on God and his words, or on nothing?",go:["Meditate on a verse now","guide","meditate"]}
];

const LORDS=[
["Our Father in heaven, hallowed be Your name.","Who is he to you today? Thank him for one thing that is true of him."],
["Your kingdom come, Your will be done, on earth as it is in heaven.","Where do you want his will today: at work, at home, in you? Name one place."],
["Give us this day our daily bread.","What do you need for today only? Ask for it plainly."],
["And forgive us our debts, as we also have forgiven our debtors.","What must you own up to? Who do you still have to forgive?"],
["And lead us not into temptation, but deliver us from the evil one.","What usually trips you up on a day like this? Ask for help before it comes."]];
const FOUR=[["What does it teach me?","Say one thing this verse tells you about God or about yourself."],["What can I thank God for?","Turn that into a thank you."],["What must I confess?","Say where you have not lived like it is true."],["What do I ask?","Ask for what you need in order to live it today."]];
const PSALMS=[[23,"when you need calm"],[13,"when God feels far away"],[51,"when you have done wrong"],[62,"when you need to rest"],[103,"when you want to say thank you"],[121,"when you need help"],[139,"when you feel unknown"]];
