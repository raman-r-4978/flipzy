// One card per line: word | part of speech | respelling | meaning | *example* | tip | speaking task
// A card's id comes from its word, so renaming a word starts that card again as new.
// Each deck is grouped by level: # B1 intermediate, # B2 upper intermediate, # C1 advanced. The levels are a rough guide.
const RAW={
work:`
# B1
follow up on|phrasal verb|FOL-oh UP on|to check on something, or take the next step after an earlier talk or message|I'll *follow up on* the invoice with finance this afternoon.|The noun has a hyphen: "a quick follow-up".|Tell a teammate about something you still need to check on this week.
on the same page|idiom|on thuh SAYM PAYJ|having the same understanding of a situation|Before we start, let's make sure we're all *on the same page* about the deadline.|Often used with "make sure" or "get".|Check that your team agrees about a plan before you begin.
heads-up|noun|HEDZ-up|an early warning, or a bit of notice|Just a *heads-up*: the server will be down tonight.|Pattern: give someone a heads-up.|Warn your team about a change that's coming soon.
get back to someone|phrasal verb|get BAK too|to reply later, when you have an answer|I'm not sure yet. Let me *get back to you* tomorrow.|Use this for replies. "Revert" means to go back to an earlier state.|You don't know an answer in a meeting. Say what you'd say.
that's a fair point|phrase|thats uh FAIR POYNT|I accept that what you said makes sense|*That's a fair point*, but I'm still worried about the cost.|Say this first, then give your own view.|Agree with part of a colleague's idea, then add a concern.
if I understand correctly|phrase|if I un-der-STAND kuh-REKT-lee|used to check that you've understood|*If I understand correctly*, you'd like the report every week.|Follow it with your own summary of what they said.|Repeat a request back to your manager to check it.
clarify|verb|KLAIR-uh-fy|to make something easier to understand|Can I *clarify* one thing before we move on?|No "about": say "clarify the plan", not "clarify about the plan".|Ask a question to make sure you understood a task.
wrap up|phrasal verb|RAP UP|to finish something, such as a meeting or task|We have five minutes left, so let's *wrap up*.|The w is silent.|End a meeting politely and say what happens next.
# B2
trade-off|noun|TRAYD-off|a choice where you give up one good thing to get another|There's always a *trade-off* between speed and quality.|Pattern: a trade-off between A and B.|Explain a choice at work where you couldn't have everything.
run something by someone|phrasal verb|RUN sum-thing BY|to tell someone your idea to get their opinion or approval|Can I *run an idea by you* before the meeting?|Put the idea in the middle: "run this by Anna".|Ask your manager for a quick opinion on an idea.
push back on|phrasal verb|PUUSH BAK on|to politely disagree with a plan or request|The client wants it by Monday, but I think we should *push back on* that date.|"Push back" can also mean to delay: "push the meeting back".|Disagree politely with a deadline that's too short.
bring someone up to speed|idiom|BRING up too SPEED|to give someone the latest information they need|Sara was on leave last week, so I'll *bring her up to speed*.|You can also "get up to speed" yourself.|Offer to update a colleague who has just come back from leave.
bottleneck|noun|BOT-ul-nek|the slow part of a process that holds everything else up|Code review has become the *bottleneck* in our releases.|Often with: create, become or remove a bottleneck.|Describe the step that slows your team down the most.
ballpark figure|noun|BAWL-park FIG-yer|a rough number, not an exact one|I don't need the exact cost, just a *ballpark figure*.|Informal. In writing, "a rough estimate" is safer.|Ask a supplier for a rough price.
address|verb|uh-DRESS|to deal with a problem or question|We need to *address* these complaints this week.|No "about": say "address the issue", not "address about the issue".|Talk about a problem your team should deal with soon.
loop someone in|phrasal verb|LOOP sum-wun IN|to include someone in a conversation or email thread|Please *loop me in* on any emails about pricing.|The opposite is "leave someone out".|Ask to be included in a discussion.
sign off on|phrasal verb|SYNE OFF on|to give official approval for something|The director has to *sign off on* the budget first.|The noun has a hyphen: "We need her sign-off."|Say who needs to approve your work before it goes live.
in the pipeline|idiom|in thuh PYPE-lyne|being planned or worked on, but not ready yet|We have two new features *in the pipeline*.|Say "in the pipeline", not "on the pipeline".|Tell a customer about something your team is working on.
roll out|phrasal verb|ROHL OWT|to launch something new, often in stages|We'll *roll out* the update to a small group first.|The noun is one word: "a smooth rollout".|Describe how your team launched something new.
feasible|adjective|FEE-zuh-bul|possible and practical to do|Is it *feasible* to finish this by Thursday?|It means something can work in real life, not only in theory.|Ask whether a plan can really be done in time.
hold off on|phrasal verb|HOHLD OFF on|to wait before doing something|Let's *hold off on* the announcement until the tests pass.|Use a noun or an -ing verb: "hold off on sending it".|Ask your team to wait before doing something.
flag|verb|FLAG|to point out a problem so that others notice it|I'd like to *flag* a risk with the timeline.|Softer than "complain about".|Point out a small risk in a project.
elaborate on|verb|ih-LAB-uh-rayt on|to explain something in more detail|Could you *elaborate on* your second point?|A polite way to say "I need more detail".|Ask a speaker to explain one point further.
walk someone through|phrasal verb|WAWK sum-wun THROO|to explain something step by step|Could you *walk me through* the new process?|The l in "walk" is silent.|Offer to explain a tool you know well.
I'd lean towards|phrase|ide LEEN tuh-WORDZ|a gentle way to say which option you prefer|*I'd lean towards* the second option because it's cheaper.|Follow it with a noun or an -ing verb: "I'd lean towards waiting".|Choose between two options and give a reason.
bandwidth|noun|BAND-width|the time and energy you have for more work|I don't have the *bandwidth* for another project this month.|Informal. It sounds softer than "I'm too busy".|Politely turn down extra work.
touch base|idiom|TUCH BAYSS|to have a short talk to share news or check progress|Let's *touch base* on Friday and see where we are.|Touch base with a person, about a topic.|Suggest a short catch-up with a colleague later this week.
take the lead on|phrase|tayk thuh LEED on|to be the person who directs a piece of work|Would you like to *take the lead on* the demo?|"Lead" rhymes with "need" here.|Offer to be in charge of a task.
stakeholder|noun|STAYK-hohl-der|anyone who is affected by a project or has a say in it|We need to update every *stakeholder* before the launch.|This includes customers and other teams, not only bosses.|Say who cares about the result of your current project.
align on|verb|uh-LYNE on|to agree on a shared plan or goal|Let's *align on* priorities before the week starts.|"Are we aligned?" means "Do we all agree?"|Ask your team to agree on what matters most.
contingency plan|noun|kun-TIN-jun-see plan|a backup plan in case something goes wrong|What's our *contingency plan* if the supplier is late?|The everyday version is "plan B".|Describe your backup plan for an important day.
constructive|adjective|kun-STRUK-tiv|meant to help someone improve|Thanks, that was really *constructive* feedback.|Often with: feedback, criticism, discussion.|Describe useful advice someone gave you about your work.
deliverable|noun|dih-LIV-er-uh-bul|something you've agreed to finish and hand over|The main *deliverable* this month is the new homepage.|Usually a thing, such as a report or a design, not an activity.|List what you have to hand over this month.
drop the ball|idiom|DROP thuh BAWL|to make a mistake by not doing your part|I *dropped the ball* on that email. I'm sorry.|Informal. Good for owning a mistake quickly.|Admit a small mistake and say how you'll fix it.
get the ball rolling|idiom|get thuh BAWL ROH-ling|to start something so that others can join in|I'll *get the ball rolling* with a quick introduction.|Useful when nobody wants to speak first.|Start a meeting or a discussion.
circle back|phrasal verb|SUR-kul BAK|to return to a topic later|Let's *circle back* to pricing at the end of the call.|Circle back to a topic, or with a person.|Suggest leaving one topic until later in a meeting.
on track|phrase|on TRAK|going as planned|We're *on track* to finish by Friday.|Pattern: on track to do something. The opposite is "off track".|Say how one of your projects is going.
fall behind|phrasal verb|FAWL bih-HYND|to do less than you planned by a certain time|We *fell behind* when two people were off sick.|Past tense: fell behind. You fall behind on or with your work.|Explain why a task is late.
hand over|phrasal verb|HAND OH-ver|to give a job or responsibility to someone else|I'll *hand over* my accounts to Priya before I go.|The noun is one word in British English: a handover.|Say what you'd pass on to someone before a holiday.
take on|phrasal verb|TAYK ON|to accept new work or responsibility|I can't *take on* anything else this week.|Often with: work, a role, a challenge.|Talk about a new responsibility you accepted.
step up|phrasal verb|STEP UP|to do more, or take responsibility, when it's needed|Everyone *stepped up* when the system went down.|It's a compliment: "Thanks for stepping up".|Thank someone who helped more than they had to.
look into|phrasal verb|LUUK IN-too|to try to find out more about a problem|Thanks for telling me. I'll *look into* it.|A useful reply when you don't have an answer yet.|A customer reports a problem. Tell them what you'll do.
go over|phrasal verb|goh OH-ver|to check or discuss something carefully|Can we *go over* the numbers once more?|More natural in speech than "review".|Ask a colleague to check something with you.
carry out|phrasal verb|KAIR-ee OWT|to do a planned piece of work|We *carried out* a survey of 200 customers.|Often with: research, a test, a survey, a plan.|Describe a test or study you did.
bring up|phrasal verb|bring UP|to start talking about a subject|I'm glad you *brought that up*.|It also means to raise a child: "She brought up three kids".|Mention a topic nobody wants to talk about.
put off|phrasal verb|puut OFF|to move something to a later time|Don't *put off* that call any longer.|Use an -ing verb after it: "I keep putting off calling him".|Admit to something you keep delaying.
call off|phrasal verb|KAWL OFF|to cancel an event or plan|They *called off* the launch at the last minute.|"Put off" means delay. "Call off" means cancel.|Explain why an event didn't happen.
stick to|phrasal verb|STIK too|to keep following a plan, rule or topic|Let's *stick to* the agenda.|Past tense: stuck to.|Remind a group to follow the plan.
weigh up|phrasal verb|WAY UP|to compare the good and bad sides before you decide|We *weighed up* the costs and the benefits.|Americans usually say just "weigh".|Compare two options before choosing one.
narrow down|phrasal verb|NAIR-oh DOWN|to make a list of choices smaller|We've *narrowed it down* to three candidates.|Pattern: narrow something down to a number.|Describe how you chose between many options.
factor in|phrasal verb|FAK-ter IN|to include something when you plan or calculate|Did you *factor in* the delivery time?|Often with: costs, time, risk.|Remind someone about a cost they forgot.
point out|phrasal verb|POYNT OWT|to tell someone about something they may not have noticed|She *pointed out* a mistake on page two.|Point something out to someone, not "point out someone something".|Mention a small mistake politely.
back someone up|phrasal verb|BAK sum-wun UP|to support what someone says|Thanks for *backing me up* in that meeting.|You can also back up a claim with facts.|Agree with a colleague and add a reason.
fill in for|phrasal verb|fil IN for|to do someone's job while they're away|I'm *filling in for* Tom this week.|In British English you'll also hear "cover for".|Explain that you're doing someone else's job today.
take over|phrasal verb|tayk OH-ver|to start being in charge of something|Maria will *take over* the project in June.|Take over from a person.|Tell a client that someone new is in charge.
deal-breaker|noun|DEEL-bray-ker|something so bad that you say no to the whole thing|The price is high, but it isn't a *deal-breaker*.|People use it about jobs, homes and dating too.|Name one thing that would make you refuse a job.
win-win|noun|WIN-win|a result that's good for everyone|Working from home on Fridays is a *win-win*.|Also an adjective: a win-win situation.|Describe a plan that helps both sides.
learning curve|noun|LUR-ning kurv|the time it takes to learn something new|The new software has a steep *learning curve*.|"Steep" means there's a lot to learn quickly.|Talk about a tool that was hard to learn.
track record|noun|TRAK rek-erd|what someone has done well or badly in the past|She has a great *track record* in sales.|Pattern: a track record of doing something.|Say why you trust a person or a company.
workload|noun|WURK-lohd|the amount of work you have to do|My *workload* doubled after the merger.|A workload is heavy or light, not "big".|Describe how busy you are at the moment.
turnaround time|noun|TURN-uh-rownd tyme|how long it takes to finish a job and send it back|What's the usual *turnaround time* for a design?|Often with: quick, fast, 24-hour.|Ask how soon a piece of work will be ready.
going forward|phrase|GOH-ing FOR-werd|from now on|*Going forward*, please send all requests to this address.|It's business English. With friends, say "from now on".|Tell your team about a new rule.
at short notice|phrase|at SHORT NOH-tis|with very little warning|Thanks for coming in *at such short notice*.|Americans say "on short notice".|Thank someone for helping you quickly.
up in the air|idiom|up in thee AIR|not decided yet|Our travel plans are still *up in the air*.|Often with "still".|Talk about a plan that isn't certain.
cut corners|idiom|KUT KOR-nerz|to do something badly to save time or money|We can't *cut corners* on safety.|Pattern: cut corners on something. It's always negative.|Explain why a job should be done properly.
from scratch|idiom|frum SKRACH|from the very beginning, using nothing that existed before|We rebuilt the site *from scratch*.|Often with: start, build, make, cook.|Talk about something you made from nothing.
have a lot on my plate|idiom|hav uh LOT on my PLAYT|to have a lot of work or problems to deal with|I *have a lot on my plate* right now, so next week is better.|A polite way to say you're too busy.|Say no to a request because you're busy.
set in stone|idiom|SET in STOHN|fixed and impossible to change|The date isn't *set in stone*, so tell me if it doesn't suit you.|Nearly always negative: "not set in stone".|Tell someone that a plan can still change.
get the green light|idiom|get thuh GREEN lyte|to get permission to start|We *got the green light* for phase two.|You can also "give" someone the green light.|Share the news that your project was approved.
the bottom line|idiom|thuh BOT-um LYNE|the most important fact|*The bottom line* is that we need more people.|In finance, it means the final profit or loss.|Give the main point of a long discussion.
hit a snag|idiom|HIT uh SNAG|to have a small, unexpected problem|We *hit a snag* with the payment page.|Lighter than "have a serious problem".|Report a small problem to your manager.
bear with me|phrase|BAIR with mee|please be patient and wait a moment|*Bear with me* while I share my screen.|It's "bear", not "bare".|Your computer is slow during a call. Ask people to wait.
delegate|verb|DEL-ih-gayt|to give part of your work to someone else|Good managers know when to *delegate*.|Delegate a task to a person.|Name a task you'd like to give to someone else.
# C1
streamline|verb|STREEM-lyne|to make a process simpler and faster|The new form helped us *streamline* hiring.|Often with: a process, a workflow, a system.|Name a process at work you'd make simpler, and say how.
play devil's advocate|idiom|play DEV-ulz AD-vuh-kit|to argue the other side, just to test an idea|Let me *play devil's advocate*: what if nobody uses it?|It tells people you're testing the idea, not attacking it.|Test a popular idea by arguing against it.
scope creep|noun|SKOHP KREEP|when a project slowly grows beyond the original plan|We missed the date because of *scope creep*.|Often with: avoid, prevent, lead to.|Explain why a project took longer than planned.
iterate|verb|IT-uh-rayt|to improve something through small, repeated changes|We'll launch a simple version and *iterate* from there.|Pattern: iterate on a design or an idea.|Describe something you improved step by step.
on the back burner|idiom|on thuh BAK BUR-ner|delayed because other things matter more now|We've put the redesign *on the back burner* until March.|Usually with "put": put it on the back burner.|Talk about a project that has been delayed.
low-hanging fruit|idiom|LOH-hang-ing FROOT|the easiest things to do or improve first|Let's fix the *low-hanging fruit* before the redesign.|No plural: "fruit", not "fruits".|Suggest one easy improvement at work.
move the needle|idiom|MOOV thuh NEE-dul|to make a real difference to a result|A new logo won't *move the needle* on sales.|Often negative: "It didn't move the needle".|Say what would really improve your team's results.
buy-in|noun|BY-in|agreement and support for a plan|We need *buy-in* from the sales team first.|Pattern: get buy-in from someone.|Explain whose support you need for an idea.
pain point|noun|PAYN poynt|a problem that keeps annoying customers or users|Slow delivery is our customers' biggest *pain point*.|Common in sales and design.|Describe a problem your customers often have.
deep dive|noun|DEEP DYVE|a very detailed look at one subject|We did a *deep dive* into last year's data.|Pattern: a deep dive into something.|Name a topic you'd like to study in detail.
granular|adjective|GRAN-yuh-ler|looking at small details|Can we get more *granular* data for each city?|Often with: data, level, detail, control.|Ask for more detail in a report.
leverage|verb|LEV-er-ij|to use something you have to get a better result|We can *leverage* our existing contacts.|Many people find it too formal. "Use" is often better.|Say how a skill of yours could help your team.
due diligence|noun|DOO DIL-ih-junss|careful checking before you make a big decision|Do your *due diligence* before you sign anything.|Pattern: do your due diligence.|Say what you'd check before buying a company or a house.
hit the ground running|idiom|HIT thuh GROWND RUN-ing|to start something new quickly and well|She *hit the ground running* in her first week.|Common in job interviews.|Say how you'd start well in a new job.
learn the ropes|idiom|LURN thuh ROHPS|to learn how to do a job|It took me a month to *learn the ropes*.|You can also "show someone the ropes".|Talk about your first weeks in a job.
cut to the chase|idiom|KUT tuh thuh CHAYSS|to get to the important part without wasting time|I'll *cut to the chase*: we're over budget.|Said to someone else, it can sound impatient.|Give important news without a long introduction.
a tall order|idiom|uh TAWL OR-der|something that's very hard to do|Finishing by Monday is *a tall order*.|A polite way to say something may be impossible.|React to a very difficult request.
go the extra mile|idiom|goh thee EK-struh MYLE|to do more than people expect|Their support team always *goes the extra mile*.|Pattern: go the extra mile for someone.|Praise someone who did more than they had to.
read between the lines|idiom|REED bih-TWEEN thuh LYNZ|to understand what someone means but doesn't say|*Reading between the lines*, I think she's unhappy with the plan.|Often starts a careful guess.|Describe a message that meant more than it said.
pull your weight|idiom|PUUL yor WAYT|to do your fair share of the work|If everyone *pulls their weight*, we'll finish today.|Often negative: "He isn't pulling his weight".|Talk about sharing work fairly in a team.
raise the bar|idiom|RAYZ thuh BAR|to set a higher standard|Their new app has really *raised the bar*.|The opposite is "lower the bar".|Name a product that made others improve.
with that in mind|phrase|with THAT in MYND|because of what was just said|We have less money this year. *With that in mind*, let's cut travel.|A smooth way to link a fact to a suggestion.|State a fact, then use it to suggest something.
take it offline|phrase|tayk it OFF-lyne|to discuss something later, outside the meeting|This is getting detailed. Can we *take it offline*?|It has nothing to do with the internet here.|Stop two people from arguing about details in a meeting.
ahead of the curve|idiom|uh-HED uv thuh KURV|more modern or advanced than others|They were *ahead of the curve* on remote work.|The opposite is "behind the curve".|Name a company that does things before others.
red tape|noun|RED TAYP|official rules that slow everything down|There's so much *red tape* involved in getting a permit.|No plural and no "a": say "a lot of red tape".|Complain about a slow official process.
put out fires|idiom|puut OWT FY-erz|to spend your time on urgent problems|I spent all day *putting out fires*.|It means you had no time for planned work.|Describe a day when everything went wrong at work.
sanity check|noun|SAN-ih-tee chek|a quick check that something makes sense|Can you do a quick *sanity check* on these figures?|Informal, and common in tech teams.|Ask a colleague to look quickly at your work.
`,
chat:`
# B1
look forward to|phrasal verb|LOOK FOR-werd too|to feel happy about something that's going to happen|I'm really *looking forward to* meeting you.|Use a noun or an -ing verb: "looking forward to meeting", not "to meet".|Talk about something good that's coming up for you.
figure out|phrasal verb|FIG-yer OWT|to understand or solve something by thinking|I can't *figure out* how to turn this off.|"It" goes in the middle: "figure it out", not "figure out it".|Talk about something that took you time to understand.
what have you been up to?|phrase|wot uv yuh bin UP too|a friendly way to ask what someone has been doing lately|Long time no see! *What have you been up to?*|Answer with an -ing verb: "I've been working a lot."|Greet a friend, then say what you've been doing.
catch up|phrasal verb|KACH UP|to talk with someone you haven't seen for a while|We should *catch up* over coffee next week.|Catch up with a person, on news.|Invite an old friend to meet you.
end up|phrasal verb|END UP|to finally be in a place or situation you didn't plan|We got lost and *ended up* in a lovely café.|Use an -ing verb after it: "We ended up staying."|Talk about a plan that changed along the way.
come up with|phrasal verb|kum UP with|to think of an idea or answer|She *came up with* a great name for the app.|Past tense: came up with.|Talk about an idea you thought of yourself.
feel like|phrase|FEEL lyke|to want to do or have something|I don't *feel like* cooking tonight.|Use a noun or an -ing verb: "feel like cooking", not "feel like to cook".|Say what you want to do this evening.
used to|phrase|YOOS-too|was true or happened often in the past, but not now|I *used to* live near the beach.|"I'm used to it" is different. It means it feels normal to me.|Talk about something you did as a child but don't do now.
get along with|phrasal verb|get uh-LONG with|to have a friendly relationship with someone|I *get along with* most of my neighbours.|"Get on with" means the same thing in British English.|Describe someone you have a good relationship with.
make up your mind|idiom|MAYK UP yer MYND|to decide|I can't *make up my mind* about the colour.|Change the middle word: my mind, her mind, their minds.|Talk about a decision you find difficult.
be into|phrase|bee IN-too|to like something and be interested in it|I'm not really *into* horror films.|Informal. Make it stronger with "really into".|Talk about a hobby you really like.
turn down|phrasal verb|TURN DOWN|to say no to an offer or request|He *turned down* the job because of the travel.|Also for volume: "Can you turn it down?"|Talk about an offer you said no to.
run out of|phrasal verb|run OWT uv|to use all of something so none is left|We've *run out of* milk again.|Also for time and patience: "I'm running out of time."|Talk about something you need to buy.
to be honest|phrase|too bee ON-ist|used before you say what you really think|*To be honest*, I didn't enjoy the film.|The h in "honest" is silent.|Give your real opinion about a film or restaurant.
hang on|phrasal verb|HANG ON|to wait for a short time|*Hang on*, I'll check my calendar.|Informal. More polite: "Just a moment, please."|You're on a call and need a second. Say what you'd say.
it's up to you|phrase|its UP tuh YOO|you can decide|Eat in or go out? *It's up to you*.|Say it warmly, or it can sound cold.|A friend asks you to choose a film. Let them decide.
pick up|phrasal verb|PIK UP|to learn something naturally, without lessons|I *picked up* some Spanish on holiday.|It also means collect: "I'll pick you up at six."|Talk about a skill you learnt without a class.
keep in touch|phrase|KEEP in TUCH|to stay in contact with someone|Let's *keep in touch* after the course.|Pattern: keep in touch with someone.|Say goodbye to a colleague who is leaving.
mess up|phrasal verb|MESS UP|to do something badly or make a mistake|I *messed up* the recipe, so we ordered pizza.|Informal. In a formal email, write "made a mistake".|Talk about something funny that went wrong.
find out|phrasal verb|fynd OWT|to learn a fact you didn't know|I just *found out* that we're neighbours.|You "find" your keys, but you "find out" information.|Share something surprising you learnt recently.
get rid of|phrase|get RID uv|to throw away or remove something you don't want|I finally *got rid of* that old sofa.|It also works for a cold or a bad habit.|Name something at home you should throw away.
give up|phrasal verb|giv UP|to stop trying, or stop a habit|Don't *give up*. You're nearly there.|Use an -ing verb: "She gave up smoking".|Encourage a friend who wants to stop trying.
take care of|phrase|tayk KAIR uv|to look after someone, or deal with something|Don't worry about dinner. I'll *take care of* it.|For people it means look after. For jobs it means do.|Offer to do a job for a friend.
hang out|phrasal verb|hang OWT|to spend relaxed time with people|We just *hung out* at home all weekend.|Past tense: hung out.|Say where you like to spend time with friends.
grow up|phrasal verb|groh UP|to become an adult|I *grew up* in a small town by the sea.|"Grow up!" also means "stop being childish".|Describe the place where you were a child.
get used to|phrase|get YOOST too|to become comfortable with something new|It took me a while to *get used to* the cold.|Use a noun or an -ing verb: "get used to driving here".|Talk about a change that felt strange at first.
on my way|phrase|on my WAY|travelling to a place now|I'm *on my way*. See you in ten minutes.|You can also do something "on the way" to a place.|Tell a friend you'll arrive soon.
by the way|phrase|by thuh WAY|used to add something or change the subject|*By the way*, did you call your sister?|In messages, people write "btw".|Add an extra piece of news to a conversation.
it depends|phrase|it dih-PENDZ|used when the answer isn't always the same|"Do you like spicy food?" "*It depends* how spicy it is."|It depends on something, not "of" something.|Answer a question that has no simple yes or no.
# B2
it slipped my mind|phrase|it SLIPT my MYND|I forgot about it|Sorry I didn't call. *It slipped my mind*.|Softer than "I forgot". Add "completely" to make it stronger.|Apologise for forgetting something small.
run into|phrasal verb|RUN IN-too|to meet someone by chance|I *ran into* my old teacher at the market.|Also for problems: "We ran into a problem."|Talk about meeting someone you didn't expect to see.
how come|phrase|HOW KUM|an informal way to ask why|*How come* you're up so early?|Keep normal word order: "How come you left?", not "How come did you leave?"|Ask a friend why they did something surprising.
put up with|phrasal verb|put UP with|to accept something annoying without complaining|I can't *put up with* this noise any longer.|More natural in speech than "tolerate".|Talk about something annoying you have to accept.
call it a day|idiom|KAWL it uh DAY|to stop working because you've done enough|It's nearly seven. Let's *call it a day*.|Use it for the end of work, not for quitting for ever.|Suggest that you and a friend stop working.
no wonder|phrase|noh WUN-der|it's not surprising|You skipped lunch? *No wonder* you're hungry.|Follow it with a full sentence.|React to a friend who slept only three hours.
out of the blue|idiom|OWT uv thuh BLOO|suddenly, when you didn't expect it|She called me *out of the blue* after five years.|It usually goes right after the action.|Talk about a surprise message or visit.
that reminds me|phrase|that ree-MYNDZ mee|used when something makes you remember something else|*That reminds me*, did you book the tickets?|A smooth way to change the topic.|Change the topic to something you need to ask.
might as well|phrase|myte az WEL|there's no better option, so let's do this|The shop's closed. We *might as well* go home.|Follow it with a base verb: "might as well go".|Your plan is cancelled. Suggest something else.
fair enough|phrase|FAIR ih-NUF|I understand and accept that|You're tired? *Fair enough*, we can go tomorrow.|Good for when you don't fully agree but accept it.|A friend cancels for a good reason. Reply kindly.
can't stand|phrase|KANT STAND|to strongly dislike|I *can't stand* waiting in long queues.|Use a noun or an -ing verb: "can't stand waiting".|Talk about something small that annoys you.
under the weather|idiom|UN-der thuh WETH-er|slightly ill|I'm a bit *under the weather*, so I'll stay in tonight.|For small illnesses, like a cold.|Explain why you can't go out tonight.
speaking of which|phrase|SPEE-king uv WICH|used to link a new point to what was just said|I'm starving. *Speaking of which*, shall we order lunch?|The new point must connect to the last one.|Move from talking about food to a restaurant you want to try.
cut down on|phrasal verb|kut DOWN on|to do, eat or use less of something|I'm trying to *cut down on* screen time.|Use a noun or an -ing verb after it.|Talk about a habit you want to reduce.
break the ice|idiom|BRAYK thee EYESS|to help people relax when they first meet|A simple question can *break the ice*.|The noun is "icebreaker".|Say how you start talking to someone new.
long story short|phrase|LONG STOR-ee SHORT|used to skip the details and give the main point|*Long story short*, we missed the train.|The full version is "to cut a long story short".|Tell a short story about a bad day.
drop by|phrasal verb|DROP BY|to visit for a short time, often without a plan|Feel free to *drop by* after work.|"Stop by" means the same thing.|Invite a neighbour to visit you.
get over|phrasal verb|get OH-ver|to feel better after an illness or a bad experience|It took me a week to *get over* the flu.|Also for feelings: "She never got over it."|Talk about recovering from something.
look up to|phrasal verb|look UP too|to admire and respect someone|I've always *looked up to* my older sister.|The opposite is "look down on".|Talk about a person you admire and say why.
tag along|phrasal verb|TAG uh-LONG|to go somewhere with someone who was already going|I'm going to the market. Want to *tag along*?|Informal and friendly.|Ask to join a friend who's going somewhere.
I could do with|phrase|I kud DOO with|I would like or need something|*I could do with* a coffee right now.|More common in British English.|Say what would make your afternoon better.
show up|phrasal verb|shoh UP|to arrive, often late or as a surprise|He *showed up* an hour late.|"Turn up" means the same.|Talk about someone who came late to something.
sleep in|phrasal verb|SLEEP IN|to stay in bed later than usual on purpose|I love *sleeping in* on Sundays.|"Oversleep" is different. That's by accident.|Say what your perfect Sunday morning is like.
doze off|phrasal verb|DOHZ OFF|to fall asleep without meaning to|I *dozed off* in front of the TV.|For a light, short sleep, often in the day.|Talk about falling asleep at the wrong time.
stay up|phrasal verb|stay UP|to go to bed later than normal|We *stayed up* until two, just talking.|"Wake up" is when sleep ends. "Stay up" is not going to sleep.|Say why you last went to bed very late.
work out|phrasal verb|wurk OWT|to exercise|I try to *work out* three times a week.|It also means to end well: "It all worked out".|Describe how you keep fit.
grab a bite|phrase|GRAB uh BYTE|to eat something quickly|Do you want to *grab a bite* before the film?|You can also "grab a coffee" or "grab lunch".|Invite a friend for some quick food.
eat out|phrasal verb|eet OWT|to have a meal in a restaurant|We don't *eat out* much these days.|The opposite is "eat in".|Say how often you go to restaurants, and why.
fall out with|phrasal verb|fawl OWT with|to argue with someone and stop being friendly|I *fell out with* my cousin over money.|Mostly British. Americans say "have a falling-out with".|Talk about an argument between friends.
make up with|phrasal verb|mayk UP with|to be friends again after an argument|Have you *made up with* your brother yet?|Two people can also just "make up".|Say how two people ended an argument.
split up|phrasal verb|split UP|to end a relationship|They *split up* after five years together.|"Break up" means the same.|Talk about a couple in a film who ended things.
get on my nerves|idiom|get on my NURVZ|to annoy me again and again|That noise is really *getting on my nerves*.|Change "my" to fit: "He gets on her nerves".|Name a small sound or habit that annoys you.
cheer someone up|phrasal verb|CHEER sum-wun UP|to make a sad person feel happier|I bought her flowers to *cheer her up*.|You can say "Cheer up!" to a friend who's a bit sad.|Say what you do when a friend is sad.
let someone down|phrasal verb|LET sum-wun DOWN|to disappoint someone who trusted you|I promised to help, and I don't want to *let you down*.|The noun is "a letdown".|Talk about a promise you had to keep.
show off|phrasal verb|shoh OFF|to try to make people admire you|He's just *showing off* his new car.|A person who does this is "a show-off".|Describe someone who likes too much attention.
look down on|phrasal verb|luuk DOWN on|to think you're better than someone|Nobody should *look down on* people without a degree.|The opposite is "look up to".|Talk about a kind of unfair attitude you've seen.
be fed up with|phrase|bee fed UP with|to be annoyed or bored because something has gone on too long|I'm *fed up with* all this rain.|Stronger than "tired of".|Complain about something that keeps happening.
take something for granted|idiom|tayk sum-thing for GRAN-tid|to forget how lucky you are to have something|We *take clean water for granted*.|You can take a person for granted too.|Name something good that people forget to value.
lose track of time|phrase|LOOZ TRAK uv TYME|to forget what time it is|Sorry I'm late. I *lost track of time*.|You can also "lose track of" things or people.|Name something that makes you forget the time.
be running late|phrase|bee RUN-ing LAYT|to be going to arrive late|I'm *running late*. Start without me.|It has nothing to do with running.|Message a friend that you'll be fifteen minutes late.
give someone a hand|idiom|GIV sum-wun uh HAND|to help someone|Can you *give me a hand* with these bags?|Give someone a hand with a thing or doing a thing.|Ask for help moving something heavy.
give someone a lift|phrase|GIV sum-wun uh LIFT|to drive someone somewhere in your car|Could you *give me a lift* to the station?|Americans say "give someone a ride".|Offer to drive a friend home.
pop in|phrasal verb|pop IN|to visit for a very short time|I'll *pop in* and see Mum on the way home.|Friendly and more British. "Stop by" is common in America.|Tell a neighbour you'd like to visit quickly.
head out|phrasal verb|hed OWT|to leave a place, or start a trip|We're about to *head out*. Do you need anything?|You can also head home, head back or head to the shops.|Tell people at home that you're leaving.
splash out on|phrasal verb|splash OWT on|to spend a lot of money on something nice|We *splashed out on* a fancy hotel.|British. Americans say "splurge on".|Talk about something expensive you enjoyed buying.
save up for|phrasal verb|sayv UP for|to keep money until you can buy something|I'm *saving up for* a new laptop.|Pattern: save up for a thing, or save up to do something.|Say what you'd like to buy one day.
chip in|phrasal verb|chip IN|to give some money or help as part of a group|We all *chipped in* and bought her a bike.|You can also chip in with an idea.|Ask friends to share the cost of a present.
rip-off|noun|RIP-off|something that costs far more than it should|Six pounds for a coffee? What a *rip-off*!|The verb has no hyphen: "They ripped us off".|Complain about something that was too expensive.
cost an arm and a leg|idiom|KOST un ARM und uh LEG|to be very expensive|The repairs *cost an arm and a leg*.|The past tense is also "cost".|Talk about something that costs too much in your city.
on a budget|phrase|on uh BUJ-it|with only a small amount of money to spend|We travelled around Spain *on a budget*.|"On a tight budget" means even less money.|Give a tip for travelling cheaply.
pay someone back|phrasal verb|PAY sum-wun BAK|to return money you borrowed|Can I *pay you back* on Friday?|As a threat, it means to take revenge.|Ask to borrow money, and say when you'll return it.
be broke|phrase|bee BROHK|to have no money|I can't come out. I'm *broke* until payday.|Informal. "Broken" is for things that don't work.|Turn down a plan because you have no money.
hit it off|idiom|HIT it OFF|to like each other as soon as you meet|We *hit it off* straight away.|Pattern: hit it off with someone.|Talk about someone you liked from the first minute.
small talk|noun|SMAWL tawk|light, polite conversation about unimportant things|I'm terrible at *small talk*.|You "make" small talk. You don't "do" it.|Start a light conversation with a stranger in a lift.
have second thoughts|idiom|hav SEK-und THAWTS|to start to doubt a decision you've made|I'm *having second thoughts* about moving.|Pattern: have second thoughts about something.|Talk about a decision you nearly changed.
sleep on it|idiom|SLEEP on it|to wait until the next day before you decide|You don't have to answer now. *Sleep on it*.|Useful when someone wants a quick answer.|Ask for time before you make a big decision.
cross my mind|idiom|KROSS my MYND|to come into my thoughts for a moment|It never *crossed my mind* that he was joking.|Very often negative: "It never crossed my mind".|Talk about something you didn't think of at the time.
ring a bell|idiom|RING uh BEL|to sound familiar|That name *rings a bell*, but I can't place it.|In questions: "Does that ring a bell?"|React to a name you think you've heard before.
on the tip of my tongue|idiom|on thuh TIP uv my TUNG|known, but impossible to remember just now|Her name is *on the tip of my tongue*.|"Tongue" rhymes with "young".|You can't remember an actor's name. Say so, and describe them.
lose my temper|phrase|LOOZ my TEM-per|to suddenly become very angry|I *lost my temper* and shouted at him.|The opposite is "keep my temper".|Talk about a time you got angry too quickly.
freak out|phrasal verb|FREEK OWT|to become very upset, scared or excited|Don't *freak out*, but there's a spider on your back.|Informal. You can also "freak someone out".|Give a friend surprising news without scaring them.
burst out laughing|phrase|BURST owt LAF-ing|to suddenly laugh loudly|We looked at each other and *burst out laughing*.|"Burst" doesn't change in the past.|Talk about laughing at the wrong moment.
over the moon|idiom|OH-ver thuh MOON|extremely happy|She was *over the moon* about the new job.|Pattern: over the moon about something.|Describe how you felt after great news.
worn out|adjective|worn OWT|very tired|I'm *worn out* after that walk.|Things can be worn out too: "worn-out shoes".|Describe a day that left you with no energy.
come down with|phrasal verb|kum DOWN with|to start to have an illness|I think I'm *coming down with* a cold.|For common illnesses, not for injuries.|Explain why you want to stay at home today.
last-minute|adjective|LAST MIN-it|done just before it's too late|We found a cheap *last-minute* flight.|Without a hyphen after "at the": "at the last minute".|Talk about something you did just in time.
picky|adjective|PIK-ee|hard to please because you like only a few things|My son is a very *picky* eater.|"Fussy" means the same in British English.|Say what you're hard to please about.
have a sweet tooth|idiom|hav uh SWEET TOOTH|to love sweet food|I *have a sweet tooth*, so I never skip dessert.|Always singular: "tooth", not "teeth".|Talk about the dessert you can't refuse.
leftovers|noun|LEFT-oh-verz|food that's still there after a meal|We had *leftovers* for lunch.|Usually plural.|Say what you do with extra food after dinner.
crave|verb|KRAYV|to want something very much, especially food|I'm *craving* something salty.|No "for": say "I crave chocolate".|Name a food you suddenly want when you're tired.
run errands|phrase|run AIR-undz|to make short trips to buy or do things|I spent the morning *running errands*.|For example: going to the bank, the post office or the shops.|List the small jobs you have to do this weekend.
tidy up|phrasal verb|TY-dee UP|to put things back in their place|Let's *tidy up* before they arrive.|"Clean" is for dirt. "Tidy up" is for mess.|Ask someone at home to put their things away.
get carried away|idiom|get KAIR-eed uh-WAY|to become so excited that you do too much|I *got carried away* and bought five books.|Good for explaining a small mistake.|Talk about a time you did too much of something fun.
open up|phrasal verb|OH-pun UP|to start to talk about your feelings|It took him years to *open up* to me.|Pattern: open up to someone about something.|Say who you talk to when you have a problem.
go with the flow|idiom|goh with thuh FLOH|to relax and accept what happens|I don't plan my holidays. I just *go with the flow*.|It describes a calm, easy person.|Say if you like to plan or to wait and see.
play it by ear|idiom|PLAY it by EER|to decide as you go, without a plan|Let's *play it by ear* and see how we feel.|It comes from playing music without reading it.|Suggest not making a fixed plan for Saturday.
make do with|phrasal verb|mayk DOO with|to manage with something that isn't ideal|We had no milk, so we *made do with* black coffee.|It's "make do", not "make due".|Talk about a time you didn't have what you needed.
kill time|idiom|KIL TYME|to do something while you wait|We *killed time* in a bookshop before the train.|Also with an amount: "I have an hour to kill".|Say what you do when you have to wait.
keep an eye on|idiom|keep un EYE on|to watch something to make sure it's safe|Could you *keep an eye on* my bag for a minute?|"Eye" is singular here.|Ask a stranger to watch your things in a café.
lose touch|phrase|LOOZ TUCH|to stop having contact with someone|We *lost touch* after university.|Pattern: lose touch with someone. The opposite is "keep in touch".|Talk about an old friend you no longer speak to.
stand out|phrasal verb|stand OWT|to be easy to notice, or better than the rest|Your photo really *stands out*.|Pattern: stand out from the crowd.|Describe something that got your attention today.
fit in|phrasal verb|fit IN|to feel that you belong in a group|It was hard to *fit in* at my new school.|Pattern: fit in with a group.|Give advice to someone who's new in your town.
sort out|phrasal verb|SORT OWT|to fix a problem or organise something|Don't worry, we'll *sort it out*.|Very common in British English.|Tell a worried friend that you'll fix something.
# C1
have a soft spot for|idiom|hav uh SOFT SPOT for|to like someone or something, often for no clear reason|I *have a soft spot for* old cars.|It's a warm, gentle phrase.|Name a film or place you love even though it isn't perfect.
bottle up|phrasal verb|BOT-ul UP|to hide strong feelings instead of talking about them|It isn't healthy to *bottle up* your anger.|Often with: feelings, anger, emotions.|Give advice to someone who never says how they feel.
take a rain check|idiom|tayk uh RAYN chek|to say no now, but suggest doing it another time|I'm exhausted. Can I *take a rain check* on dinner?|American. Pattern: take a rain check on something.|Politely move an invitation to another day.
a blessing in disguise|idiom|uh BLES-ing in dis-GYZE|something that seems bad but turns out well|Losing that job was *a blessing in disguise*.|You can only see it later, so it's often in the past.|Talk about bad luck that led to something good.
the last straw|idiom|thuh LAST STRAW|the final small problem that makes you lose patience|When he forgot my birthday, that was *the last straw*.|Often with "That's it": "That's it. This is the last straw."|Talk about the moment you decided you'd had enough.
turn a blind eye|idiom|TURN uh BLYND EYE|to pretend you haven't noticed something wrong|Teachers often *turn a blind eye* to chewing gum.|Pattern: turn a blind eye to something.|Name a small rule that people often ignore.
bite off more than you can chew|idiom|BYTE off MOR thun yoo kun CHOO|to try to do more than you're able to|I think I *bit off more than I could chew* with this course.|Change "you" to fit the person.|Talk about a time you agreed to do too much.
get out of hand|idiom|get OWT uv HAND|to become impossible to control|The party *got a bit out of hand*.|Often with "a bit" or "a little".|Describe a small problem that quickly grew.
in the same boat|idiom|in thuh SAYM BOHT|in the same difficult situation|Don't worry, we're all *in the same boat*.|A kind way to show you understand.|Comfort a friend who has the same problem as you.
a far cry from|idiom|uh FAR KRY frum|very different from|This flat is *a far cry from* my old student room.|Usually compares now with before.|Compare your life now with ten years ago.
go down a rabbit hole|idiom|goh DOWN uh RAB-it hohl|to get lost in one topic for hours, usually online|I *went down a rabbit hole* watching videos about bees.|It comes from the story "Alice in Wonderland".|Name a topic you once read about for hours.
wind someone up|phrasal verb|WYND sum-wun UP|to annoy someone, or joke with them by saying untrue things|Ignore him. He's just *winding you up*.|British. "Wind" rhymes with "kind" here.|Talk about a friend who likes to tease people.
rub someone the wrong way|idiom|RUB sum-wun thuh RONG way|to annoy someone without meaning to|Something about his tone *rubbed me the wrong way*.|In Britain you'll also hear "rub someone up the wrong way".|Describe a comment that annoyed you a little.
be at a loss|phrase|bee at uh LOSS|to not know what to do or say|I'm *at a loss* to explain what happened.|"At a loss for words" means you can't speak.|Describe a moment when you didn't know what to do.
pet peeve|noun|PET PEEV|a small thing that annoys you a lot|My biggest *pet peeve* is people who talk in the cinema.|British speakers also say "pet hate".|Tell a friend about a small thing you can't stand.
let the cat out of the bag|idiom|let thuh KAT owt uv thuh BAG|to tell a secret by mistake|Who *let the cat out of the bag* about the party?|For light secrets, not serious ones.|Talk about a surprise that someone spoiled.
second nature|noun|SEK-und NAY-cher|something so familiar that you do it without thinking|After a year, driving became *second nature*.|No "a": say "It's second nature to me".|Name a skill that feels automatic to you now.
wear your heart on your sleeve|idiom|WAIR yor HART on yor SLEEV|to show your feelings openly|She *wears her heart on her sleeve*, so you always know how she feels.|Change "your" to fit the person.|Say if you show your feelings or hide them.
`,
native:`
# B1
no worries|phrase|noh WUR-eez|it's fine, or you're welcome|"Sorry I'm late." "*No worries*!"|It answers both "sorry" and "thank you".|A friend says sorry for a small mistake. Reply.
my bad|phrase|my BAD|that was my mistake|Oh, *my bad*. I thought you'd finished.|Only for small mistakes. For serious ones, say "I'm so sorry".|You took someone's seat by accident. Say something.
I'm good|phrase|ime GUUD|no, thank you|"More coffee?" "*I'm good*, thanks."|Add "thanks", so it doesn't sound cold.|Someone offers you more food. Say no in a friendly way.
sounds good|phrase|SOWNDZ GUUD|I agree with that plan|"Shall we meet at six?" "*Sounds good*."|Short for "That sounds good".|Agree to a friend's plan for tonight.
no way|phrase|noh WAY|I can't believe it, or definitely not|*No way*! You met her in real life?|Your voice shows which meaning you want.|React to very surprising news.
what's up?|phrase|wuts UP|an informal hello, or a way to ask what's wrong|Hey, *what's up?* You look worried.|As a hello, answer "Not much". Don't list your news.|Greet a friend, then ask why they called.
never mind|phrase|NEV-er MYND|forget it, because it isn't important|"What did you say?" "*Never mind*, it wasn't important."|It can also comfort someone: "Never mind, try again".|Someone didn't hear your joke. Tell them to forget it.
same here|phrase|SAYM HEER|me too|"I'm so tired today." "*Same here*."|It works after positive and negative sentences.|A friend says they hate Mondays. Agree.
how's it going?|phrase|howz it GOH-ing|a friendly way to ask how someone is|Hi, Sam! *How's it going?*|A short answer is normal: "Good, thanks. You?"|Greet a colleague you meet in the corridor.
take your time|phrase|tayk yor TYME|don't hurry|*Take your time*. We're not in a rush.|It's kind, not a complaint.|A friend is slow to choose from the menu. Be kind.
go ahead|phrase|goh uh-HED|yes, you may, or please start|"Can I open the window?" "Sure, *go ahead*."|Useful when two people speak at once: "Sorry, go ahead".|Someone asks to use your charger. Say yes.
here you go|phrase|HEER yoo goh|said when you give something to someone|*Here you go*. Careful, it's hot.|"Here you are" means the same, but is a little more formal.|Hand a friend their coffee and say something.
that makes sense|phrase|that mayks SENSS|I understand why|Ah, *that makes sense*. Thanks for explaining.|Better than saying "OK, OK" when someone explains something.|Someone explains why they changed the plan. Reply.
I guess so|phrase|eye GESS soh|yes, but I'm not very sure or very happy about it|"Is he coming?" "*I guess so*."|A flat voice makes it sound unhappy.|Agree to something without much excitement.
you're kidding|phrase|yor KID-ing|I can't believe it|*You're kidding*! They cancelled it again?|As a question, it checks if it's a joke: "Are you kidding?"|React to news that seems impossible.
# B2
gotcha|phrase|GOT-chuh|I understand|"Turn left at the bank." "*Gotcha*."|From "got you". Informal, so don't use it in formal emails.|A friend gives you directions. Show you understand.
hang in there|phrase|HANG in THAIR|keep going, even though it's hard|*Hang in there*. The exams are nearly over.|A warm thing to say to someone having a hard time.|Encourage a friend who's having a difficult month.
good call|phrase|GUUD KAWL|that was a smart decision|Bringing an umbrella was a *good call*.|You can say it alone: "Good call!"|Praise a friend's clever decision.
it's on me|phrase|its on MEE|I'll pay for it|Put your card away. Lunch is *on me*.|A café can say it too: "It's on the house" means it's free.|Offer to pay for a friend's coffee.
I'm down|phrase|ime DOWN|I'd like to do that|"Pizza tonight?" "Yeah, *I'm down*."|Pattern: down for something, or down to do something.|Say yes to a friend's plan for the weekend.
count me in|phrase|KOWNT mee IN|I want to join|A trip to the lake? *Count me in*!|The opposite is "count me out".|Say you want to join a group trip.
I'm swamped|phrase|ime SWOMPT|I have far too much to do|I'd love to help, but *I'm swamped* this week.|Pattern: swamped with work.|Explain why you can't meet this week.
I'm beat|phrase|ime BEET|I'm very tired|What a day. *I'm beat*.|No "very": say "I'm so beat" or just "I'm beat".|Tell a friend why you're going home early.
I'm starving|phrase|ime STAR-ving|I'm very hungry|Is there any food? *I'm starving*.|It's an exaggeration, and everyone knows it.|Suggest going to eat right now.
I'm all set|phrase|ime AWL SET|I'm ready, or I don't need anything else|"Do you need a bag?" "No, *I'm all set*."|American. You'll hear it in shops and restaurants.|A waiter asks if you need anything else. Reply.
you bet|phrase|yoo BET|yes, of course, or you're welcome|"Can you help me move this?" "*You bet*!"|Friendly and mostly American.|A neighbour asks for a small favour. Say yes.
don't sweat it|phrase|dohnt SWET it|don't worry about it|You forgot the bread? *Don't sweat it*.|"Sweat" rhymes with "wet".|Tell a friend that their small mistake doesn't matter.
no big deal|phrase|noh big DEEL|not important or serious|I missed the bus, but it's *no big deal*.|To make it a problem, you "make a big deal out of" it.|Something small went wrong. Say it doesn't matter.
it's not the end of the world|idiom|its not thee END uv thuh WURLD|it's bad, but not that serious|If we miss the train, *it's not the end of the world*.|Said about yourself, it's calm. To others, say it gently.|Comfort a friend who failed a driving test.
that's a shame|phrase|thats uh SHAYM|that's sad or disappointing|You can't come? *That's a shame*.|It has nothing to do with feeling ashamed.|A friend can't come to your party. Reply.
bummer|noun|BUM-er|something disappointing|They sold out? What a *bummer*.|Alone, it shows sympathy: "Oh, bummer".|A friend's holiday was cancelled. React.
tell me about it|phrase|TEL mee uh-BOWT it|I know, because I have the same problem|"The traffic is awful." "*Tell me about it*."|It isn't a request. Don't start to explain.|A friend complains about high prices. Agree strongly.
you can say that again|phrase|yoo kun say THAT uh-GEN|I completely agree|"It's freezing!" "*You can say that again*."|Stress "that".|Agree with someone who says the food is amazing.
I know, right?|phrase|eye NOH RYTE|I agree with you completely|"This cake is so good." "*I know, right?*"|It isn't a real question, so nobody answers it.|A friend says a film was boring. Agree.
go for it|phrase|GOH for it|do it, don't be afraid|If you want the job, *go for it*!|Often used to encourage someone.|Encourage a friend who wants to start a business.
give it a shot|idiom|giv it uh SHOT|to try something|I've never skied, but I'll *give it a shot*.|"Give it a go" and "give it a try" mean the same.|Say you'll try a food you've never eaten.
be my guest|phrase|bee MY GEST|yes, please do|"May I sit here?" "*Be my guest*."|With a cold voice, it can mean "I don't care".|Someone wants to use your pen. Say yes.
help yourself|phrase|help yor-SELF|take what you want without asking|There's juice in the fridge. *Help yourself*.|Pattern: help yourself to something.|Welcome a guest and offer them snacks.
suit yourself|phrase|SOOT yor-SELF|do what you want, even if I don't agree|"I'll walk." "*Suit yourself*, but it's raining."|It can sound a little annoyed.|A friend refuses your good advice. Reply.
whatever works|phrase|wut-EV-er WURKS|any choice is fine with me|"Six or seven?" "*Whatever works* for you."|Friendlier than just "whatever", which can sound rude.|A friend asks what time to meet. Let them choose.
either way|phrase|EE-ther WAY|in both cases, it makes no difference|We can walk or drive. *Either way*, we'll be on time.|You can also say "EYE-ther".|Compare two plans that both work.
I owe you one|phrase|eye OH yoo WUN|thank you, and I'll help you one day too|Thanks for covering for me. *I owe you one*.|"One" means one favour.|Thank a friend who saved you from a problem.
you shouldn't have|phrase|yoo SHUUD-unt hav|a warm way to say thank you for a present|Flowers? Oh, *you shouldn't have*!|It isn't a complaint. Smile when you say it.|Someone gives you a surprise present. React.
long time no see|phrase|LONG tyme noh SEE|hello, I haven't seen you for a long time|Hey, Ana! *Long time no see*.|The grammar is strange, but it's correct as it is.|Greet a friend you haven't seen for a year.
what brings you here?|phrase|wut BRINGZ yoo HEER|a friendly way to ask why someone is in a place|So, *what brings you here?* Work or holiday?|Softer than "Why are you here?"|Start talking to someone at a party or an event.
I'd better get going|phrase|ide BET-er get GOH-ing|I should leave now|It's late. *I'd better get going*.|A polite way to end a visit or a chat.|End a long chat with a neighbour.
catch you later|phrase|KACH yoo LAY-ter|goodbye, see you soon|I've got a class now. *Catch you later*!|Only for people you know well.|Say goodbye to a friend you'll see again today.
take it easy|phrase|tayk it EE-zee|relax, or goodbye|You've been ill, so *take it easy* this week.|To an angry person, it means "calm down".|Give advice to a friend who works too much.
don't get me started|phrase|DOHNT get mee STAR-tid|I could complain about that for a long time|*Don't get me started* on the parking here.|Pattern: don't get me started on something.|Name a topic you could complain about for an hour.
kind of|phrase|KYND uv|a little, or in some way|I'm *kind of* tired, so I might stay in.|In fast speech it sounds like "kinda". "Sort of" means the same.|Describe a film that you liked, but not completely.
or something|phrase|or SUM-thing|used when you aren't being exact|Do you want to get coffee *or something*?|It makes an invitation sound relaxed.|Invite someone to do something after work.
and stuff|phrase|und STUF|and other similar things|I need to buy milk, eggs *and stuff*.|Very informal. In writing, use "and so on".|Say what you usually buy at the supermarket.
you know what?|phrase|yoo NOH WUT|used just before you say something new or surprising|*You know what?* Let's just stay at home.|Nobody answers it. Keep talking.|Change your mind about going out tonight.
the thing is|phrase|thuh THING iz|used to introduce a problem or the real reason|I'd love to come. *The thing is*, I have no one to watch the kids.|It softens bad news.|Explain why you can't accept an invitation.
I mean|phrase|eye MEEN|used to explain or correct what you just said|It was good. *I mean*, it wasn't perfect, but I enjoyed it.|Very common in speech. Too many can sound unsure.|Give an opinion, then make it clearer.
to be fair|phrase|tuh bee FAIR|used to add a point that makes a judgement kinder|He was late, but *to be fair*, the trains were awful.|Good for balancing a complaint.|Complain about someone, then say something in their defence.
if you ask me|phrase|if yoo ASK mee|in my opinion|*If you ask me*, the first one was better.|People say it even when nobody asked.|Give your opinion about a popular film or app.
crack me up|phrasal verb|KRAK mee UP|to make me laugh a lot|That dog *cracks me up* every time.|Change "me" to fit: "She cracks us up".|Talk about someone who always makes you laugh.
believe it or not|phrase|bih-LEEV it or NOT|this is surprising, but true|*Believe it or not*, I used to be shy.|Put it at the start or the end of the sentence.|Share a surprising fact about yourself.
not gonna lie|phrase|not GUN-uh LYE|I'll be honest|*Not gonna lie*, I cried at the end.|Very informal. "Gonna" is how people say "going to".|Admit something a little embarrassing.
not my thing|phrase|not MY thing|something I don't enjoy|Camping is *not really my thing*.|A polite way to say you don't like something.|Turn down an activity you don't enjoy.
I'm not a big fan of|phrase|ime not uh big FAN uv|I don't really like|*I'm not a big fan of* horror films.|Softer than "I don't like" or "I hate".|Say politely that you don't like a food.
I couldn't care less|phrase|eye KUUD-unt kair LESS|it doesn't matter to me at all|*I couldn't care less* what they think.|Many Americans say "I could care less" and mean the same.|Name something popular that doesn't interest you.
what's the point of|phrase|wuts thuh POYNT uv|used to say that something isn't useful|*What's the point of* having a gym card if you never go?|Use an -ing verb after it.|Question a rule that seems useless.
I can't help it|phrase|eye KANT HELP it|I'm not able to stop myself|I know I talk too much. *I can't help it*.|Also with an -ing verb: "I can't help laughing".|Admit to a habit you can't stop.
drive someone crazy|idiom|DRYVE sum-wun KRAY-zee|to annoy someone very much|That alarm is *driving me crazy*.|"Drive someone mad" is common in Britain.|Complain about a noise near your home.
that's it|phrase|THATS it|it's finished, or that's exactly right|Add salt, stir, and *that's it*.|With an angry voice, it means "I've had enough".|Explain a very easy recipe and end with this phrase.
there you go|phrase|THAIR yoo goh|well done, or that's what you wanted|Turn it a bit more. *There you go*!|It's also said when you hand something over.|Teach a friend something, then show they got it right.
what's the catch?|phrase|wuts thuh KACH|what's the hidden problem?|It's free? *What's the catch?*|Used when an offer seems too good.|React to an offer that seems too good to be true.
you never know|phrase|yoo NEV-er NOH|it's possible, even if it isn't likely|Apply anyway. *You never know*!|A hopeful way to say "maybe".|Encourage a friend to enter a competition.
fingers crossed|idiom|FING-gerz KROST|I hope it goes well|I have the interview tomorrow. *Fingers crossed*!|People often show crossed fingers when they say it.|Wish yourself or a friend luck.
knock on wood|idiom|NOK on WUUD|said after good news, so that your luck doesn't change|I haven't been ill all year, *knock on wood*.|British speakers say "touch wood".|Say something good about your health or your car.
just in case|phrase|just in KAYSS|because something might happen|Take a jacket *just in case*.|Use a present tense after it: "in case it rains".|Tell someone what to pack for a trip, and why.
hit the sack|idiom|HIT thuh SAK|to go to bed|I'm exhausted. I'm going to *hit the sack*.|"Hit the hay" means the same.|Tell your family you're going to bed.
binge-watch|verb|BINJ-woch|to watch many episodes one after another|We *binge-watched* the whole series in a weekend.|"Binge" rhymes with "hinge".|Talk about a series you watched too fast.
# C1
knock yourself out|idiom|NOK yor-self OWT|go ahead and do it if you want to|"Can I try to fix it?" "*Knock yourself out*."|A joking tone. It often means "I don't think it will work".|A friend wants to try your very spicy sauce. Reply.
for what it's worth|phrase|for wut its WURTH|said before an opinion that may or may not help|*For what it's worth*, I think you did the right thing.|Online, people write "fwiw".|Give kind support to someone who doubts a decision.
that ship has sailed|idiom|that SHIP haz SAYLD|it's too late for that now|I wanted to study medicine, but *that ship has sailed*.|You can say it with a smile or with regret.|Talk about a chance you can't have again.
it is what it is|phrase|it IZ wut it IZ|we can't change it, so we have to accept it|The flight is delayed. *It is what it is*.|To a very sad person, it can sound cold.|Accept a small piece of bad luck calmly.
no strings attached|idiom|noh STRINGZ uh-TACHT|with no hidden conditions|You get a free month, *no strings attached*.|Often about offers, gifts and money.|Describe an offer that's completely free.
on the fence|idiom|on thuh FENSS|not able to decide between two choices|I'm still *on the fence* about the new flat.|Pattern: on the fence about something.|Talk about a decision you haven't made yet.
that's a stretch|phrase|thats uh STRECH|that isn't quite true or likely|He's good, but calling him a genius? *That's a bit of a stretch*.|Politer than "That's not true".|Disagree with someone who's exaggerating.
I wouldn't put it past him|idiom|eye WUUD-unt puut it PAST him|I think he could do something that bad|Did he lie? *I wouldn't put it past him*.|Change "him" to fit. It's nearly always negative.|Say you're not surprised by someone's bad behaviour.
don't hold your breath|idiom|dohnt HOHLD yor BRETH|don't expect it to happen soon|They promised a refund, but *don't hold your breath*.|A dry, slightly funny tone.|Talk about a promise you don't believe.
easier said than done|idiom|EE-zee-er SED thun DUN|it sounds simple, but it's hard to do|"Just relax." "That's *easier said than done*."|A good reply to advice that's too simple.|Reply to someone who says "Just wake up earlier".
so far, so good|phrase|soh FAR soh GUUD|everything has gone well until now|"How's the new job?" "*So far, so good*."|It means there's still more to come.|Say how something new in your life is going.
the elephant in the room|idiom|thee EL-uh-funt in thuh ROOM|a big problem that everyone sees but nobody mentions|Let's talk about *the elephant in the room*: we have no money.|Often with "address" or "talk about".|Bring up a difficult subject in a group.
bite the bullet|idiom|BYTE thuh BUUL-it|to do something unpleasant because you have to|I finally *bit the bullet* and went to the dentist.|Past tense: bit the bullet.|Talk about something you avoided but then did.
no-brainer|noun|noh-BRAY-ner|a very easy decision|Half the price and better quality? It's a *no-brainer*.|It describes the decision, not a person.|Describe a choice that was very easy to make.
throw someone under the bus|idiom|THROH sum-wun UN-der thuh BUS|to blame someone else to protect yourself|He *threw me under the bus* in front of the boss.|Common when people talk about work.|Describe a time someone was blamed unfairly.
get something off your chest|idiom|get sum-thing OFF yor CHEST|to say something that's been worrying you|I need to *get something off my chest*.|You usually feel better after it.|Start an honest talk with a friend.
take your word for it|idiom|tayk yor WURD for it|to believe you without checking|I've never been there, so I'll *take your word for it*.|Sometimes it means "I don't want to try it myself".|A friend says snake tastes good. Reply.
beats me|phrase|BEETS mee|I have no idea|"Why is it closed?" "*Beats me*."|Very informal. The word "it" is left out.|Someone asks a question you can't answer.
take it with a grain of salt|idiom|tayk it with uh GRAYN uv SAWLT|to not believe something completely|He exaggerates, so *take it with a grain of salt*.|British speakers say "a pinch of salt".|Warn a friend about something they read online.
you had to be there|phrase|yoo HAD tuh bee THAIR|the story isn't funny unless you saw it happen|It was so funny! Well, I guess *you had to be there*.|Said when nobody laughs at your story.|Tell a funny story that needs this ending.
toss-up|noun|TOSS-up|a situation where two results or choices are equally likely|It's a *toss-up* between Italian and Thai food.|From tossing a coin. Pattern: a toss-up between A and B.|Describe two choices you like equally.
read the room|idiom|REED thuh ROOM|to notice how people feel before you speak or act|He told a joke at a funeral. *Read the room*!|Often used when someone fails to do it.|Describe someone who said the wrong thing at the wrong time.
go off on a tangent|idiom|goh OFF on uh TAN-junt|to suddenly start talking about something different|Sorry, I *went off on a tangent*. Where was I?|A useful phrase to get back to your topic.|Start a story, leave the topic, then come back to it.
slippery slope|idiom|SLIP-uh-ree SLOHP|a small step that could lead to something much worse|One day off becomes two. It's a *slippery slope*.|Often used in arguments and debates.|Name a small habit that can become a big problem.
call someone out|phrasal verb|KAWL sum-wun OWT|to tell someone publicly that their behaviour is wrong|She *called him out* for interrupting.|Pattern: call someone out for or on something.|Talk about a time someone spoke up about bad behaviour.
`,
rich:`
# B2
concise|adjective|kun-SICE|short and clear, with no extra words|Keep your update *concise*: three points at most.|Use it instead of "short and clear".|Explain your job in one concise sentence.
reluctant|adjective|rih-LUK-tunt|not willing, or slow to agree to something|I was *reluctant* to speak at first.|Pattern: reluctant to do something.|Talk about something you didn't want to do at first.
daunting|adjective|DAWN-ting|making you feel nervous because it seems difficult|Speaking to a full room can feel *daunting*.|Often with "task": a daunting task.|Talk about a task that looked too hard at first.
subtle|adjective|SUT-ul|small and not easy to notice|There's a *subtle* difference between the two colours.|The b is silent.|Describe a small change that made a difference.
compelling|adjective|kum-PEL-ing|so strong or interesting that it convinces you|She made a *compelling* case for a four-day week.|Often with: case, argument, reason, story.|Give a strong reason to learn a language.
anticipate|verb|an-TISS-uh-payt|to expect something and get ready for it|We *anticipate* some delays next week.|Stronger than "expect", because you also prepare.|Talk about a problem you saw coming.
ambiguous|adjective|am-BIG-yoo-us|unclear because it can mean more than one thing|The instructions were *ambiguous*, so we asked again.|Use it instead of "not clear".|Talk about a message you misunderstood.
tedious|adjective|TEE-dee-us|boring because it's long or slow|Copying the data by hand is *tedious*.|Use it instead of "very boring" for tasks.|Talk about a boring task you'd love to automate.
resilient|adjective|rih-ZIL-yunt|able to recover quickly from problems|Small teams are often more *resilient* than they look.|The noun is "resilience".|Describe a person who recovered from a hard time.
substantial|adjective|sub-STAN-shul|large in size, amount or importance|We saw a *substantial* rise in sign-ups.|Often with: amount, increase, difference.|Describe a big change in your life or work.
convey|verb|kun-VAY|to communicate an idea or feeling|A photo can *convey* more than a long email.|Often with: a message, a feeling, meaning.|Talk about how you show thanks without words.
inevitable|adjective|in-EV-ih-tuh-bul|certain to happen and impossible to avoid|With no testing, bugs were *inevitable*.|Use it instead of "sure to happen".|Talk about a change that had to happen.
versatile|adjective|VUR-suh-tul|useful in many ways, or good at many things|Rice is one of the most *versatile* foods there is.|In British English it ends like "tile": VUR-suh-tile.|Describe a tool or person that can do many things.
coherent|adjective|koh-HEER-unt|logical, clear and easy to follow|I was too tired to give a *coherent* answer.|Often with: argument, plan, answer.|Explain your plan for next week in a clear order.
hinder|verb|HIN-der|to make it harder for something to happen|Poor internet *hindered* our progress.|The noun is "hindrance".|Talk about something that slows your learning down.
diligent|adjective|DIL-ih-junt|working hard and with care|She's *diligent* about her daily practice.|The noun is "diligence".|Describe a hard-working person you know.
thrive|verb|THRYVE|to grow, do well and be happy|Some people *thrive* under pressure.|Thrive on a challenge, thrive in a place.|Say where or when you do your best work.
vivid|adjective|VIV-id|very clear, bright or detailed|I have a *vivid* memory of my first day at school.|Often with: memory, dream, colour, description.|Describe a memory you can still see clearly.
profound|adjective|pruh-FOWND|very deep or strong|That book had a *profound* effect on me.|Often with: effect, impact, change.|Talk about something that changed how you think.
deteriorate|verb|dih-TEER-ee-uh-rayt|to get worse over time|Her eyesight began to *deteriorate* last year.|Often with: health, weather, quality.|Talk about something that has got worse over time.
empathy|noun|EM-puh-thee|the ability to understand how someone else feels|Good managers listen with *empathy*.|Sympathy is feeling sorry for someone. Empathy is feeling with them.|Talk about a time someone really understood you.
advocate|verb|AD-vuh-kayt|to support an idea in public|He *advocates* shorter meetings.|The noun ends in "-kit": an advocate of shorter meetings.|Talk about an idea you strongly support.
abundant|adjective|uh-BUN-dunt|more than enough, in large amounts|Mangoes are *abundant* here in summer.|The noun is "abundance".|Talk about something there's plenty of in your town.
acknowledge|verb|uk-NOL-ij|to accept or show that something is true|He *acknowledged* that he'd made a mistake.|Softer than "admit", and good for work.|Accept that someone else has a good point.
adapt|verb|uh-DAPT|to change so that you fit a new situation|It took time to *adapt* to working at night.|Adapt to something. "Adopt" is a different word.|Talk about a change you got used to.
adequate|adjective|AD-ih-kwit|enough, or good enough|The room is small but *adequate*.|It isn't strong praise. It can even sound negative.|Describe something that was only just good enough.
apparent|adjective|uh-PAIR-unt|easy to see or understand|It soon became *apparent* that we were lost.|"Apparently" is different. It means "people say so".|Talk about the moment you noticed a problem.
appealing|adjective|uh-PEEL-ing|attractive or interesting|The idea of a quiet weekend is very *appealing*.|Pattern: appealing to someone.|Describe a holiday that you'd love to have.
assume|verb|uh-SOOM|to think something is true without checking|I *assumed* you'd already eaten.|Useful for explaining a misunderstanding.|Talk about something you wrongly believed.
considerable|adjective|kun-SID-er-uh-bul|large in size, amount or importance|The move took a *considerable* amount of time.|Use it instead of "a lot of" in formal English.|Describe something that needed a lot of effort.
consistent|adjective|kun-SISS-tunt|always happening or behaving in the same way|She's one of our most *consistent* players.|Often with: results, quality, approach.|Describe someone whose work is always good.
crucial|adjective|KROO-shul|extremely important|Sleep is *crucial* for good health.|Stronger than "important". Pattern: crucial to or for something.|Name one thing that's extremely important in your job.
decline|verb|dih-KLYNE|to politely refuse, or to become less|I had to *decline* the invitation.|More formal than "turn down" or "go down".|Politely refuse an offer.
demanding|adjective|dih-MAN-ding|needing a lot of time, effort or attention|Nursing is a *demanding* job.|For people, it means they expect a lot.|Describe the hardest part of your work or studies.
distinct|adjective|dih-STINKT|clearly different or easy to notice|The two dialects are quite *distinct*.|Pattern: distinct from something.|Describe two things that people often mix up.
emphasize|verb|EM-fuh-syze|to show that something is especially important|I want to *emphasize* one point.|No "on": say "emphasize the cost", not "emphasize on the cost".|Tell someone the most important rule of a game.
enhance|verb|en-HANSS|to make something better|A little lemon *enhances* the flavour.|For things that are already good. It isn't used for people.|Say how you'd make your home or office nicer.
evaluate|verb|ih-VAL-yoo-ayt|to think carefully about how good or useful something is|We need to *evaluate* both options.|Often with: options, results, risk.|Say how you decide if a product is good.
exaggerate|verb|ig-ZAJ-uh-rayt|to make something sound bigger or worse than it is|He *exaggerates*. It wasn't that bad.|Spelt with two g's and one r.|Tell a small story, then admit you made it bigger.
flexible|adjective|FLEK-suh-bul|able to change easily|My hours are quite *flexible*.|Also for people who can bend their bodies easily.|Say how free your working hours are.
genuine|adjective|JEN-yoo-in|real and honest|She showed *genuine* interest in my work.|The end sounds like "in", not "ine".|Describe someone who's always sincere.
hesitate|verb|HEZ-ih-tayt|to wait before you act, because you aren't sure|I *hesitated* before I pressed "Send".|Useful in emails: "Please don't hesitate to contact me".|Talk about a moment when you weren't sure what to do.
insight|noun|IN-syte|a clear understanding of something complicated|The interviews gave us new *insights* into our customers.|Pattern: insight into something.|Share something useful you learnt from a book or a person.
justify|verb|JUSS-tuh-fy|to give a good reason for something|How can you *justify* that price?|Often with: a cost, a decision, spending.|Give reasons for something expensive you bought.
overwhelming|adjective|oh-ver-WEL-ming|so strong or so much that it's hard to deal with|The number of choices was *overwhelming*.|It can be positive: "overwhelming support".|Describe a day when there was too much to deal with.
persuade|verb|per-SWAYD|to make someone agree to do something|I *persuaded* him to come with us.|Pattern: persuade someone to do something.|Try to make a friend visit your home town.
reliable|adjective|rih-LY-uh-bul|able to be trusted to work or behave well|I need a car that's cheap but *reliable*.|It works for people, machines and information.|Describe a person or thing you can always trust.
relevant|adjective|REL-uh-vunt|connected with what's being discussed|Please send only the *relevant* pages.|Pattern: relevant to something.|Say which of your skills matter most for your job.
rewarding|adjective|rih-WOR-ding|making you feel happy because it's worth doing|Teaching is tiring but *rewarding*.|It's about feeling good, not about money.|Talk about something difficult that felt good to do.
stubborn|adjective|STUB-ern|refusing to change your mind|He's too *stubborn* to ask for directions.|Usually negative. "Determined" is the positive word.|Describe a person or a pet that never gives in.
sufficient|adjective|suh-FISH-unt|enough for what you need|Two days should be *sufficient*.|More formal than "enough".|Say how much time you need for a task.
thorough|adjective|THUR-oh|careful, and covering every detail|The doctor gave me a *thorough* check.|Don't mix it up with "through" or "though".|Describe someone who always does a complete job.
vague|adjective|VAYG|not clear or not detailed|His answer was a bit *vague*.|It rhymes with "plague". Often with: idea, memory, answer.|Talk about instructions that didn't help you.
worthwhile|adjective|wurth-WYLE|good enough to be worth the time or money|The long drive was *worthwhile* in the end.|Pattern: it's worthwhile doing something.|Talk about something hard that was worth the effort.
outcome|noun|OWT-kum|the final result of something|Nobody could predict the *outcome* of the vote.|Often with: positive, likely, final.|Describe how a meeting or a match ended.
# C1
articulate|verb|ar-TIK-yuh-layt|to express an idea clearly in words|She *articulated* the problem in one sentence.|The adjective ends in "-lit": an articulate speaker.|Describe someone who explains ideas well.
meticulous|adjective|muh-TIK-yuh-lus|extremely careful about every detail|He's *meticulous* about checking his work.|Use it instead of "very careful".|Describe someone who never misses a detail.
nuance|noun|NOO-ahnss|a small but important difference in meaning or feeling|The summary is good, but it misses some *nuance*.|The adjective is "nuanced": a nuanced answer.|Talk about a topic that isn't simply right or wrong.
pragmatic|adjective|prag-MAT-ik|practical and realistic, not based on theory|We took a *pragmatic* approach and fixed the worst bugs first.|Often with "approach": a pragmatic approach.|Describe a simple, practical solution you chose.
candid|adjective|KAN-did|honest and direct, even when it's uncomfortable|Thank you for being so *candid* with me.|Often with: feedback, conversation, answer.|Give your real view of something at work.
wary|adjective|WAIR-ee|careful because something may be risky|Be *wary* of emails that ask for your password.|Pattern: wary of something.|Talk about something people should be careful of.
alleviate|verb|uh-LEE-vee-ayt|to make pain or a problem less serious|A short walk helped to *alleviate* my headache.|Often with: pain, stress, pressure, traffic.|Say how you reduce stress after work.
exacerbate|verb|ig-ZASS-er-bayt|to make a bad situation worse|Skipping breaks will only *exacerbate* the stress.|Only for bad things. Use it instead of "make worse".|Describe something that made a problem worse.
plausible|adjective|PLAW-zuh-bul|reasonable and likely to be true|That's a *plausible* explanation, but let's check.|Often with: explanation, excuse, reason.|Give a believable reason for being late.
prevalent|adjective|PREV-uh-lunt|common in a place or at a time|Remote work is far more *prevalent* now.|Prevalent in a place, prevalent among people.|Talk about a habit that's common where you live.
adept|adjective|uh-DEPT|very good at doing something|She's *adept* at handling difficult customers.|Pattern: adept at doing something.|Talk about something you've become good at.
discrepancy|noun|dis-KREP-un-see|a difference between things that should match|There's a *discrepancy* between the two reports.|Pattern: a discrepancy between A and B.|Report a difference between two numbers.
mitigate|verb|MIT-ih-gayt|to make something bad less serious or harmful|Backups *mitigate* the risk of losing data.|Often with: a risk, damage, an effect.|Say how you reduce a risk at work or at home.
eloquent|adjective|EL-uh-kwunt|able to speak or write well and move people|His *eloquent* speech changed a few minds.|For people, speeches and writing.|Describe a speaker you enjoy listening to.
scrutinize|verb|SKROO-tuh-nyze|to look at something very carefully to find problems|The auditors *scrutinized* every invoice.|Use it instead of "check very carefully".|Talk about something you always check twice.
unprecedented|adjective|un-PRESS-ih-den-tid|never having happened before|The team got an *unprecedented* number of orders.|Often with: level, number, growth.|Talk about something that happened for the first time.
mundane|adjective|mun-DAYN|ordinary and not interesting|I listen to podcasts during *mundane* chores.|Use it instead of "ordinary and boring".|Talk about a dull daily task and how you get through it.
elusive|adjective|ih-LOO-siv|hard to find, catch or achieve|A good night's sleep has been *elusive* lately.|Often with: goal, success, answer.|Talk about something you want but can't quite get.
arbitrary|adjective|AR-bih-trair-ee|chosen with no real reason or system|The deadline seems completely *arbitrary*.|Often with: decision, rule, number.|Complain about a rule that has no clear reason.
astute|adjective|uh-STOOT|quick to understand a situation and use it well|That was an *astute* observation.|Often with: observation, investor, politician.|Praise someone who noticed what others missed.
blatant|adjective|BLAY-tunt|bad and done openly, without shame|That was a *blatant* lie.|Only for bad things: a blatant lie, blatant cheating.|Describe a time someone clearly broke a rule.
cumbersome|adjective|KUM-ber-sum|slow, heavy or hard to use|The booking process is far too *cumbersome*.|For objects and for processes.|Describe a system that takes too many steps.
detrimental|adjective|det-ruh-MEN-tul|causing harm|Too much screen time can be *detrimental* to sleep.|Pattern: detrimental to something. More formal than "harmful".|Name a habit that's bad for people's health.
disparity|noun|dih-SPAIR-ih-tee|a big and often unfair difference|There's a clear *disparity* in pay between the two teams.|Pattern: a disparity in something, between A and B.|Describe an unfair difference in your country.
elicit|verb|ih-LISS-it|to get a reaction or information from someone|Her question *elicited* an honest answer.|It sounds like "illicit", which means illegal.|Say how you get a quiet person to talk.
endeavour|noun|en-DEV-er|a serious attempt to do something new or hard|Starting a restaurant is a risky *endeavour*.|Formal. The American spelling is "endeavor".|Talk about a big project you'd like to try.
fleeting|adjective|FLEE-ting|lasting for only a very short time|I caught a *fleeting* glimpse of her in the crowd.|Often with: glimpse, moment, thought.|Describe a beautiful moment that didn't last.
foster|verb|FOSS-ter|to help something good to grow|Good leaders *foster* trust in their teams.|Often with: trust, creativity, a sense of something.|Say how a school can make students more curious.
futile|adjective|FYOO-tul|with no chance of success|It's *futile* to argue with him.|Often with: attempt, effort. British speakers say "FYOO-tyle".|Talk about something you tried that never worked.
impartial|adjective|im-PAR-shul|not supporting one side more than another|A judge has to be *impartial*.|Often with: advice, observer. The opposite is "biased".|Explain who you ask when you need fair advice.
imply|verb|im-PLY|to suggest something without saying it directly|Are you *implying* that I'm wrong?|The speaker implies. The listener infers.|Describe a comment with a hidden meaning.
intricate|adjective|IN-trih-kit|with many small, detailed parts|The watch has an *intricate* design.|Often with: design, pattern, detail, plot.|Describe something beautiful with a lot of detail.
intuitive|adjective|in-TOO-ih-tiv|easy to understand without being taught|The app is so *intuitive* that nobody needs a manual.|Common for software and design.|Name an app that was easy from the first day.
lucrative|adjective|LOO-kruh-tiv|making a lot of money|She turned her hobby into a *lucrative* business.|Often with: business, deal, contract, career.|Name a job that pays very well, and say why.
notorious|adjective|noh-TOR-ee-us|famous for something bad|This road is *notorious* for accidents.|Pattern: notorious for something. It's never a compliment.|Name a place that's known for something bad.
obsolete|adjective|ob-suh-LEET|no longer used, because something newer exists|Phones make many gadgets *obsolete*.|Often with: become, make something.|Name something from your childhood that nobody uses now.
oblivious|adjective|uh-BLIV-ee-us|not noticing what's happening around you|He was *oblivious* to the noise.|Pattern: oblivious to something.|Describe someone who never notices anything.
paramount|adjective|PAIR-uh-mownt|more important than anything else|Safety is *paramount*.|No "very" or "most", because it's already the strongest.|Say what matters most in your job.
perpetuate|verb|per-PECH-oo-ayt|to make something bad continue|Films can *perpetuate* unfair ideas about people.|Often with: a myth, a problem, a stereotype.|Name a false idea that people keep repeating.
prone|adjective|PROHN|likely to do or suffer something bad|I'm *prone* to headaches when I'm tired.|Pattern: prone to a noun or an -ing verb.|Name a mistake you often make.
redundant|adjective|rih-DUN-dunt|not needed, because something else already does the job|The second paragraph is *redundant*.|In Britain, "made redundant" means losing your job.|Point out something that could be removed from your routine.
rigorous|adjective|RIG-er-us|careful, strict and complete|Every toy goes through *rigorous* testing.|Often with: testing, training, standards.|Describe an exam or a training course that was very strict.
tentative|adjective|TEN-tuh-tiv|not certain or final yet|We've set a *tentative* date in May.|Often with: date, plan, agreement, step.|Suggest a date that might change.
ubiquitous|adjective|yoo-BIK-wih-tus|seeming to be everywhere|Coffee shops are *ubiquitous* in this city.|It starts with a "yoo" sound, so say "a ubiquitous brand".|Name something you see everywhere you go.
viable|adjective|VY-uh-bul|able to work or succeed|Is the plan financially *viable*?|Often with: option, alternative, business.|Suggest another way to travel to work that could really succeed.
`,
// Pronunciation cards: the last column says how to say the word, in place of a speaking task
say:`
# B1
comfortable|adjective|KUMF-ter-bul|making you feel relaxed, with no pain or stress|This chair is really *comfortable*.|Not "com-for-TAY-bul".|Three beats, not four. The "or" in the middle disappears.
develop|verb|dih-VEL-up|to grow or change over time, or to make something new|We *develop* software for small shops.|Not "DEV-uh-lop". "Developer" and "development" follow the same rule.|Stress the second part.
think|the "th" sound|THINK|to use your mind, or to have an opinion|I *think* the third one is best.|Not "tink" or "sink". Practise with: thin, thank, three.|Put the tip of your tongue between your teeth and blow air out.
schedule|noun|SKEJ-ool|a plan that shows when things will happen|What's your *schedule* like on Monday?|Both are correct. Pick one and stay with it.|Americans say "SKEJ-ool". In Britain you'll also hear "SHED-yool".
very well|"v" and "w"|VAIR-ee WEL|in a very good way|She did *very well* in the interview.|Practise with: vest and west, vine and wine.|For v, touch your lower lip with your top teeth. For w, round your lips and touch nothing.
asked|"-ed" endings|ASKT|the past form of "ask": to say something as a question|I *asked* him twice.|Same ending: worked, helped, finished.|One beat. The "-ed" is just a t sound.
wanted|"-ed" endings|WAWN-tid|the past form of "want": to wish for something|I *wanted* to call you earlier.|Same ending: needed, started, decided.|Two beats. After t or d, "-ed" sounds like "id".
hotel|noun|hoh-TEL|a building where you pay to stay, usually when you travel|Which *hotel* are you staying at?|Not "HOH-tul".|Stress the end, not the start.
photographer|noun|fuh-TOG-ruh-fer|a person who takes photos, often as a job|My cousin is a wedding *photographer*.|Compare: PHO-to-graph, pho-TOG-ra-pher, pho-to-GRAPH-ic.|The stress moves to the second part.
leave / live|long and short "i"|LEEV / LIV|"leave" is to go away from a place, and "live" is to have your home somewhere|I *live* near here, but I *leave* early.|Same pair: sheep and ship, seat and sit.|"Leave" is long, with a wide smile. "Live" is short and relaxed.
image|noun|IM-ij|a picture, or the idea people have of someone or something|The *image* takes too long to load.|Same ending: message, package, manage.|The end sounds like "ij", not "age".
won't|verb|WOHNT|the short form of "will not"|I *won't* be late, I promise.|"Want" is different: WAHNT. People often mix them up.|A long "oh" sound, so it rhymes with "don't".
vegetable|noun|VEJ-tuh-bul|a plant that you eat, such as a carrot or a potato|Which *vegetable* do you like most?|Not "ve-ge-TAY-bul".|Three beats. The second e disappears.
Wednesday|noun|WENZ-day|the day between Tuesday and Thursday|The meeting is on *Wednesday*.|Not "WED-nes-day".|Two beats. The first d is silent.
clothes|noun|KLOHZ|the things you wear, such as shirts and trousers|I need to wash my *clothes*.|Not "KLOH-thes".|One beat. It can sound just like "close" in "close the door".
interesting|adjective|IN-truh-sting|making you want to know more|That's a really *interesting* question.|Not "in-ter-REST-ing".|Usually three beats, with the stress on the first.
months|noun|MUNTHS|the twelve parts of a year, such as May and June|I've been learning for six *months*.|In fast speech many people say "munts", and that's fine.|One beat. Say "th" with your tongue between your teeth, then add s.
temperature|noun|TEM-pruh-cher|how hot or cold something is|What's the *temperature* today?|Some people say four beats: TEM-per-uh-cher.|Often three beats. The second e disappears.
recipe|noun|RESS-uh-pee|a set of instructions for cooking something|Can you send me the *recipe*?|Not "reh-SYPE".|Three beats. You do say the last e.
island|noun|EYE-lund|a piece of land with water all around it|We spent a week on a small *island*.|Same silent s: aisle, which sounds like "I'll".|The s is silent.
women|noun|WIM-in|more than one adult female person|Three *women* started the company.|One woman is "WUUM-un". The first part changes, not just the end.|The o sounds like the i in "swim".
listen|verb|LISS-un|to pay attention to a sound or to what someone says|*Listen* to this song.|Same silent t: castle, whistle, fasten.|The t is silent.
thought|the "th" sound|THAWT|the past form of "think", or an idea in your mind|I *thought* you were at home.|Not "taught" or "sought". Same ending: bought, brought.|One beat. Start with your tongue between your teeth. The "gh" is silent.
busy|adjective|BIZ-ee|having a lot to do, or full of people|Are you *busy* tonight?|Not "BUZ-ee". "Business" starts the same way: BIZ-niss.|The u sounds like the i in "big".
ship / sheep|short and long "i"|SHIP / SHEEP|a "ship" is a large boat, and a "sheep" is a farm animal with wool|There's a *sheep* on the *ship*.|Same pair: fill and feel, chip and cheap.|"Ship" is short and relaxed. "Sheep" is long, with a wide smile.
thirteen / thirty|numbers|thur-TEEN / THUR-tee|the numbers 13 and 30|She's *thirteen*, not *thirty*.|Same pattern: fourteen and forty, fifteen and fifty.|For "-teen" numbers, stress the end. For "-ty" numbers, stress the start.
# B2
colleague|noun|KOL-eeg|someone you work with|I had lunch with a *colleague*.|The "ue" at the end is silent.|Two beats, with the stress on the first.
pronunciation|noun|pruh-nun-see-AY-shun|the way a word is said|I'm working on my *pronunciation*.|The verb is "pronounce", but the noun has no "ou".|Say "nun" in the middle, not "noun".
receipt|noun|rih-SEET|a piece of paper or an email that shows what you paid for|Could I have a *receipt*, please?|It rhymes with "seat".|The p is silent.
record|noun and verb|REK-erd / rih-KORD|as a noun, information that's been kept, and as a verb, to save sound, video or facts|Please *record* the call so we have a *record*.|Same pattern: present, object, increase.|The noun has stress at the start. The verb has stress at the end.
determine|verb|dih-TUR-min|to find out the facts about something, or to decide it|We need to *determine* the cause.|Stress the middle part.|The end sounds like "min", not "mine".
queue|noun|KYOO|a line of people who are waiting|There's a long *queue* at the bank.|Every letter after the q is silent.|One beat, exactly like the letter Q.
analysis|noun|uh-NAL-uh-sis|a careful study of something to understand it better|The *analysis* took two weeks.|The verb is different: AN-uh-lyze.|Stress the second part.
architecture|noun|AR-kih-tek-cher|the design and style of buildings|I love the *architecture* in this city.|Same k sound: architect, chaos, character.|The first "ch" is a k sound.
purchase|verb|PUR-chus|to buy something, in formal English|You can *purchase* tickets online.|Stress the first part.|The end sounds like "chus", not "chase".
debt|noun|DET|money that you owe to someone|She finally paid off her *debt*.|Same silent b: doubt, subtle.|The b is silent.
component|noun|kum-POH-nunt|one of the parts that make up a machine or a system|Each *component* is tested first.|Not "COM-po-nent".|Stress the middle part.
executive|noun|ig-ZEK-yuh-tiv|a person with an important job who helps to run a company|She spoke to a senior *executive*.|"Execute" is different: EK-suh-kyoot.|Stress "ZEK". The x sounds like "gz".
percentage|noun|per-SEN-tij|an amount out of every hundred|What *percentage* of users came back?|Not "PER-cen-tage".|Stress "SEN". The end sounds like "tij".
salmon|noun|SAM-un|a large fish with pink flesh that people often eat|I'll have the grilled *salmon*.|Same silent l: calm, half, talk.|The l is silent.
suite|noun|SWEET|a set of connected things, such as hotel rooms or computer programs|We use the whole *suite* of apps.|"Suit", which you wear, rhymes with "boot".|It sounds exactly like "sweet".
says|verb|SEZ|the form of "say" that goes with he, she and it|She *says* she'll be late.|Not "SAYZ". "Said" is short too: SED.|One short beat that rhymes with "fez".
iron|noun|EYE-ern|a strong, hard metal, or a tool for making clothes smooth|The gate is made of *iron*.|Not "EYE-ron".|The r comes after the vowel, so it sounds like "eye-urn".
muscle|noun|MUSS-ul|a part of your body that you use to move|I pulled a *muscle* in my leg.|It sounds exactly like "mussel", the seafood.|The c is silent.
vehicle|noun|VEE-ih-kul|a machine that carries people or things, such as a car or a bus|Please move your *vehicle*.|Stress the first part. Start with your top teeth on your lower lip.|The h is silent for most speakers.
foreign|adjective|FOR-un|from a country that isn't your own|Do you speak any *foreign* languages?|Same silent g: sign, design, campaign.|Two beats. The g is silent.
chocolate|noun|CHOK-lit|a sweet brown food made from cocoa beans|I'd like some hot *chocolate*.|Not "cho-ko-LAYT".|Two beats for most speakers. The middle o disappears.
knowledge|noun|NOL-ij|the things you know and understand|His *knowledge* of history is amazing.|Same ending: college, message.|The k is silent, and the start sounds like "nol", not "know".
height|noun|HYTE|how tall or high someone or something is|What *height* is the door?|Not "HAYT". "Weight" looks similar but rhymes with "late".|It rhymes with "light".
variety|noun|vuh-RY-uh-tee|a number of different kinds of the same thing|They sell a wide *variety* of cheese.|"Various" is different: VAIR-ee-us.|Four beats, with the stress on the second.
breath / breathe|noun and verb|BRETH / BREETH|a "breath" is the air you take in, and to "breathe" is to take air in and out|Take a deep *breath* and *breathe* out slowly.|Same pattern: bath and bathe, cloth and clothe.|The noun is short, with a soft "th". The verb is long, and the "th" buzzes.
advice / advise|noun and verb|ud-VICE / ud-VIZE|"advice" is an opinion about what someone should do, and to "advise" is to give it|I *advise* you to take her *advice*.|"Advice" has no plural: say "some advice".|The noun ends with an s sound. The verb ends with a z sound.
economy / economic|noun and adjective|ih-KON-uh-mee / ek-uh-NOM-ik|the "economy" is a country's system of money, jobs and trade, and "economic" means connected with it|The *economy* needs *economic* reform.|Words that end in "-ic" usually have stress just before the end.|The stress moves. It's on "KON" in the noun and "NOM" in the adjective.
particularly|adverb|per-TIK-yuh-ler-lee|especially, or more than usual|I'm not *particularly* hungry.|Practise it slowly: per, TIK, yuh, ler, lee.|Five beats. Stress "TIK", and keep the end light and quick.
aisle|noun|EYEL|the space you walk along between rows of seats or shelves|I'd like an *aisle* seat, please.|"Isle", a small island, sounds the same.|It sounds exactly like "I'll". The s is silent.
# C1
cache|noun|KASH|a place where a computer keeps data so it can load faster next time|Try clearing your *cache*.|Not "catch" or "ka-SHAY".|It sounds exactly like "cash".
algorithm|noun|AL-guh-rith-um|a set of steps that a computer follows to solve a problem|The *algorithm* picks what you see.|The "th" is soft, as in "this".|Four beats, with the stress on the first.
entrepreneur|noun|on-truh-pruh-NUR|a person who starts their own business|He became an *entrepreneur* at twenty.|It comes from French, so it starts like "on".|Stress the very end.
hierarchy|noun|HY-er-ar-kee|a system where people or things are ranked by importance|The company has a very flat *hierarchy*.|Four beats when you say it slowly.|It starts like "higher". The "ch" is a k sound.
niche|noun|NEESH|a small, special part of a market, or a job that suits you very well|They found a *niche* in the market.|It means a small, special area.|Say "neesh". In American English you'll also hear "nitch".
colonel|noun|KUR-nul|an officer with a high rank in the army|The *colonel* gave the order.|Not "KOL-oh-nel".|It sounds exactly like "kernel". There's an r sound, but no r in the spelling.
choir|noun|KWY-er|a group of people who sing together|My aunt sings in a *choir*.|Not "CHOY-er".|It rhymes with "fire" and starts like "quick".
facade|noun|fuh-SAHD|the front of a building, or a false appearance that hides the truth|The building has a beautiful *facade*.|You'll also see it written "façade". Not "fuh-KAYD".|The c sounds like s. Stress the end.
mischievous|adjective|MISS-chuh-vus|liking to have fun by playing tricks or causing small trouble|The puppy had a *mischievous* look.|Many people say "miss-CHEE-vee-us", but there's no i after the v.|Three beats, with the stress on the first.
rural|adjective|RUUR-ul|in or connected with the countryside, not the city|They moved to a *rural* area.|Practise slowly: RUUR, then ul.|Two r sounds close together. Keep your tongue back and don't touch the top of your mouth.
epitome|noun|ih-PIT-uh-mee|a perfect example of something|He's the *epitome* of calm.|Not "EP-ih-tohm". It means a perfect example.|Four beats. You do say the last e.
genre|noun|ZHON-ruh|a type of book, film, music or art|What *genre* of music do you like?|It comes from French. Not "JEN-er".|It starts with the soft sound in the middle of "vision".
sixth|number|SIKSTH|number six in order, after the fifth|Our office is on the *sixth* floor.|Practise in parts: siks, then th. Don't add a vowel.|Say "six", then put your tongue between your teeth for "th".
buffet|noun|buh-FAY|a meal where you serve yourself from a table of different dishes|The hotel has a breakfast *buffet*.|British speakers often say "BUUF-ay".|For food, the t is silent and the end sounds like "fay".
fatigue|noun|fuh-TEEG|a feeling of being extremely tired|*Fatigue* is a common sign of flu.|The "ue" is silent. Same ending: league, intrigue.|Two beats, with the stress on the end.
`};
// Words a voice may read the wrong way on their own
const HEAR={'say-record':'a record. to record.','say-leave-live':'to leave. to live.','rich-articulate':'to articulate','rich-advocate':'to advocate','work-address':'to address','chat-be-into':'to be into something'};
const TOPICS=[
'Describe a problem you solved at work recently. What did you do first?',
"Tell the story of a trip that didn't go to plan.",
'Should people work from home, in the office, or both?',
'Explain what your team does to someone who has never heard of it.',
"Talk about a film or series you'd recommend, and say why.",
'Is it better to plan everything or to go with the flow?',
'Describe a mistake you learnt from.',
"Talk about a habit you're trying to build.",
'Convince your manager to try one new tool or idea.',
'Describe the place where you grew up.',
'If you could change one rule at work, what would it be?',
'Talk about a person who has influenced you.',
'Describe your perfect weekend from morning to night.',
'Does social media do more good than harm?',
'Talk about a meeting that went well. Why did it work?',
'Describe a meal you could eat every day.',
'Is it better to be a specialist or a generalist?',
'Talk about feedback that helped you improve.',
'What would you do with one extra free day each week?',
"Explain how to do something you're good at, step by step."];
