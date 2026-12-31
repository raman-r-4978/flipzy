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
deal with|phrasal verb|DEEL with|to take action on a problem or a task|I'll *deal with* the emails after lunch.|Past tense: dealt with, said "delt".|Name one task you have to do first tomorrow.
set up|phrasal verb|SET UP|to arrange or prepare something so that it's ready|Can you *set up* a call for Thursday?|The noun is one word: a setup.|Offer to arrange a meeting.
hand in|phrasal verb|HAND IN|to give finished work to the person who asked for it|I have to *hand in* the report by five.|"Turn in" means the same in American English.|Say what you have to finish and give to someone this week.
fill out|phrasal verb|FIL OWT|to write information on a form|Please *fill out* this form before your visit.|"Fill in" means the same and is common in Britain.|Tell a visitor what to do at the front desk.
in charge of|phrase|in CHARJ uv|having control of something and responsibility for it|Who's *in charge of* the budget?|Use a noun or an -ing verb after it.|Say what you're in charge of at work or at home.
make sure|phrase|mayk SHOOR|to check that something is true or gets done|*Make sure* you save the file before you close it.|Pattern: make sure that, or make sure to.|Remind a colleague to do something important.
as soon as possible|phrase|uz SOON uz POSS-uh-bul|at the earliest time you can|Please reply *as soon as possible*.|Written "ASAP" for short. It can sound pushy, so add "please".|Ask politely for something urgent.
take notes|phrase|tayk NOHTS|to write down important points while you listen|Could someone *take notes* during the call?|To "make a note of" something is to write down just one thing.|Ask someone to write down the main points of a meeting.
day off|noun|DAY OFF|a day when you don't have to work|I'm taking a *day off* on Friday.|Plural: days off.|Ask your manager for a free day next week.
be responsible for|phrase|bee rih-SPON-suh-bul for|to have the duty of doing or looking after something|I'm *responsible for* training new staff.|Good in interviews. Use a noun or an -ing verb after it.|Describe two of your main duties.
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
keep up with|phrasal verb|KEEP UP with|to move or learn as fast as someone or something else|It's hard to *keep up with* all the changes.|The opposite is "fall behind".|Talk about something that changes too quickly for you.
run over|phrasal verb|RUN OH-ver|to continue past the planned time|Sorry, my last meeting *ran over*.|It also means to hit someone with a car, so the context matters.|Apologise for being late because of a long meeting.
draw up|phrasal verb|DRAW UP|to prepare a plan or a formal document|Our lawyer is *drawing up* a contract.|Often with: a contract, a plan, a list.|Say what document you'd prepare before starting a business.
come up|phrasal verb|KUM UP|to happen when you didn't expect it|Something's *come up*, so I can't make the meeting.|A polite way to cancel without giving details.|Cancel a meeting without explaining everything.
follow through|phrasal verb|FOL-oh THROO|to finish what you said you would do|He has great ideas, but he never *follows through*.|Pattern: follow through on a promise.|Talk about a promise you kept, even though it was hard.
phase out|phrasal verb|FAYZ OWT|to stop using something slowly, step by step|They're *phasing out* the old system this year.|The opposite is "phase in".|Name something your company or country should slowly stop using.
set aside|phrasal verb|SET uh-SYDE|to keep time or money for a special purpose|I *set aside* an hour a day for reading.|Often with: time, money, an hour.|Say what you'd like to keep more time for.
speed up|phrasal verb|SPEED UP|to go faster, or make something go faster|How can we *speed up* the approval process?|The opposite is "slow down".|Suggest a way to make a slow task faster.
cut back on|phrasal verb|KUT BAK on|to use, do or spend less of something|We need to *cut back on* travel this year.|Often about money. Use a noun or an -ing verb after it.|Name one cost your team could reduce.
take into account|phrase|tayk IN-too uh-KOWNT|to think about something when you make a decision|Did you *take* the holidays *into account*?|Short objects go in the middle: "take that into account".|Say what people forget when they plan a project.
get down to|phrasal verb|get DOWN too|to start doing something seriously|Right, let's *get down to* business.|Use a noun or an -ing verb: "get down to writing".|End the small talk and start a meeting.
break down|phrasal verb|BRAYK DOWN|to divide something into smaller parts|Let's *break* the project *down* into steps.|Machines also "break down" when they stop working.|Explain a big task in three small steps.
build on|phrasal verb|BILD on|to use something good as a base for more progress|I'd like to *build on* what Maria said.|A friendly way to add your idea to someone else's.|Agree with a colleague and add one more idea.
boil down to|phrasal verb|BOYL DOWN too|to have one main cause or point|It all *boils down to* money.|Usually with "it all" or "the problem".|Give the main reason for a problem at work.
live up to|phrasal verb|LIV UP too|to be as good as people expected|The product didn't *live up to* the hype.|Often with: expectations, a promise, a name.|Talk about something that disappointed you.
meet a deadline|phrase|MEET uh DED-lyne|to finish work by the agreed time|We worked all weekend to *meet the deadline*.|The opposite is "miss a deadline".|Talk about a time you finished something just in time.
burnout|noun|BURN-owt|extreme tiredness from working too much for too long|After two years without a break, she had *burnout*.|The verb is two words: burn out. A person is "burnt out".|Give advice to someone who works too much.
workaround|noun|WURK-uh-rownd|a way to avoid a problem when you can't fix it|There's a *workaround* until the bug is fixed.|Very common in tech teams.|Describe a trick you use when something doesn't work.
setback|noun|SET-bak|a problem that slows your progress|Losing the client was a big *setback*.|You "suffer" or "have" a setback.|Talk about a problem that slowed you down.
drawback|noun|DRAW-bak|a disadvantage of something|The main *drawback* is the price.|Pattern: a drawback of or to something.|Name one bad side of working from home.
feedback|noun|FEED-bak|comments about how well someone did something|Thanks for the *feedback*. It really helped.|No plural: say "some feedback", not "feedbacks".|Ask someone for comments on your work.
brainstorm|verb|BRAYN-storm|to think of many ideas quickly, usually in a group|Let's *brainstorm* some names for the app.|The noun is "a brainstorming session".|Invite your team to think of ideas for an event.
milestone|noun|MYLE-stohn|an important point in a project or a life|Reaching 1,000 users was a real *milestone*.|You "reach" or "hit" a milestone.|Describe an important moment in your career or life.
top priority|noun|TOP pry-OR-ih-tee|the thing you must do before anything else|Fixing this bug is our *top priority*.|Pattern: make something a top priority.|Say what matters most to you this month.
outsource|verb|OWT-sorss|to pay another company to do part of your work|We *outsource* our customer support.|Pattern: outsource something to a company.|Name a job at home you'd pay someone else to do.
overlook|verb|oh-ver-LUUK|to not notice something, or to forget about it|I'm sorry, I *overlooked* your message.|It can also mean to have a view: "The room overlooks the sea".|Apologise for missing an email.
compromise|verb|KOM-pruh-myze|to accept less than you want so that everyone can agree|We *compromised* and split the cost.|It's also a noun: "reach a compromise".|Talk about a time you and someone else met in the middle.
negotiate|verb|nih-GOH-shee-ayt|to discuss something in order to reach an agreement|She *negotiated* a better salary.|Pattern: negotiate with a person, over or about a thing.|Try to get a lower price for something.
collaborate|verb|kuh-LAB-uh-rayt|to work together with someone on something|We're *collaborating* with a team in Berlin.|Pattern: collaborate with someone on something.|Talk about a project you did with other people.
coordinate|verb|koh-OR-dih-nayt|to organise people or parts so that they work well together|Who's *coordinating* the event?|Often with: a project, an effort, a team.|Describe how you'd organise a big family party.
implement|verb|IM-pluh-ment|to start using a plan or a system|We'll *implement* the changes in March.|A formal word for "put into action".|Name one rule you'd start at your workplace.
allocate|verb|AL-uh-kayt|to give a share of time, money or people to a task|We've *allocated* two days for testing.|Pattern: allocate something to a person or a task.|Say how you'd divide a small budget for a trip.
estimate|verb|ESS-tuh-mayt|to make a careful guess about a number|I *estimate* it will take three weeks.|The noun ends in "-mit": a rough estimate.|Guess how long it takes to clean your home, and say why.
postpone|verb|pohst-POHN|to move an event to a later time|The meeting has been *postponed* until Tuesday.|More formal than "put off". Pattern: postpone until or to.|Write a short message that moves a meeting to next week.
overdue|adjective|oh-ver-DOO|late, because it should already have been done or paid|This invoice is two weeks *overdue*.|Often with: payment, bill, library book.|Politely remind someone about a late payment.
backlog|noun|BAK-log|a large amount of work that's waiting to be done|We have a *backlog* of 200 orders.|Pattern: a backlog of something. You "clear" a backlog.|Describe the jobs that are waiting for you.
time-consuming|adjective|TYME kun-SOO-ming|taking a lot of time to do|Checking every page is very *time-consuming*.|It isn't always negative, but it often sounds like it.|Name a task that takes far too long.
straightforward|adjective|strayt-FOR-werd|easy to do or understand|The setup is quite *straightforward*.|For people, it means honest and direct.|Explain something simple that you can teach in a minute.
user-friendly|adjective|YOO-zer FREND-lee|easy for people to use|The new site is much more *user-friendly*.|For tools, apps and instructions, not for people.|Describe an app that anyone could use.
up to date|adjective|UP tuh DAYT|modern, or having the latest information|Is this list *up to date*?|Add hyphens before a noun: "an up-to-date list".|Ask if some information is still correct.
in advance|phrase|in ud-VANSS|before something happens|Please book your seat *in advance*.|In emails: "Thanks in advance".|Say what you always prepare before a trip.
on behalf of|phrase|on bih-HAF uv|as the representative of someone, or in their place|I'm writing *on behalf of* the whole team.|Useful in emails and speeches.|Thank someone for the whole group.
in terms of|phrase|in TURMZ uv|when you think about one part of something|*In terms of* price, this one is the best.|Useful for comparing things one point at a time.|Compare two phones by price and by quality.
with regard to|phrase|with rih-GARD too|about, in formal English|*With regard to* your question, the answer is yes.|No s: "with regard to". But "regards" at the end of an email has one.|Start a formal reply to a customer's question.
as a result|phrase|az uh rih-ZULT|because of that|The server failed. *As a result*, we lost a day.|Good for joining a cause to what happened next.|Explain a problem, then say what happened because of it.
on the other hand|phrase|on thee UTH-er HAND|used to give the opposite side of an argument|It's cheap. *On the other hand*, it's slow.|You don't need to say "on the one hand" first.|Give one good and one bad side of living in a city.
to sum up|phrase|tuh sum UP|used before a short final summary|*To sum up*, we need more time and more people.|Good at the end of a talk.|Finish a short talk about your job.
just to confirm|phrase|JUST tuh kun-FURM|used to check that you have the right information|*Just to confirm*, we're meeting at ten?|Great for emails after a call.|Check the time and place of a meeting.
I was wondering if|phrase|eye wuz WUN-der-ing if|a very polite way to ask for something|*I was wondering if* you could help me with this.|The past tense makes it softer.|Ask your manager for a favour.
would you mind|phrase|wuud yoo MYND|a polite way to ask someone to do something|*Would you mind* closing the door?|Use an -ing verb. "No, not at all" means yes, I'll do it.|Ask a stranger to move their bag.
correct me if I'm wrong|phrase|kuh-REKT mee if ime RONG|used before you say something you aren't completely sure about|*Correct me if I'm wrong*, but wasn't that last year?|A polite way to say someone else has made a mistake.|Question a fact that a colleague has just said.
let's move on|phrase|lets MOOV ON|used to change to the next subject|If there are no more questions, *let's move on*.|Pattern: move on to the next point.|End one topic in a meeting and start another.
I'll get right on it|phrase|ile get RYTE on it|I'll start doing it immediately|"Can you send that today?" "Sure, *I'll get right on it*."|Friendly and positive. Mostly American.|Your manager asks for something urgent. Reply.
sit in on|phrasal verb|SIT IN on|to go to a meeting or class just to watch and listen|Could I *sit in on* your next sales call?|You're there to learn, not to take part.|Ask to watch a meeting so that you can learn.
at the end of the day|idiom|at thee END uv thuh DAY|when you think about what matters most|*At the end of the day*, it's your decision.|It isn't about the evening. Don't use it too often.|Say what matters most to you in a job.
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
the ins and outs|idiom|thee INZ und OWTS|all the small details of something|It took me months to learn *the ins and outs* of tax law.|Pattern: the ins and outs of something.|Name a subject that you know in great detail.
think on your feet|idiom|THINK on yor FEET|to react quickly and well without preparing|In sales, you have to *think on your feet*.|A useful strength to mention in interviews.|Talk about a time you had to find an answer fast.
hands-on|adjective|HANDZ-ON|involving doing something yourself, not just reading about it|We want someone with *hands-on* experience.|Often with: experience, training, manager.|Say how you like to learn new skills.
moving target|idiom|MOO-ving TAR-git|a goal that keeps changing, so it's hard to reach|The launch date has become a *moving target*.|It often describes plans, dates and rules.|Talk about a goal that kept changing.
one-size-fits-all|adjective|WUN syze fits AWL|made to suit everyone, but often not ideal for anyone|There's no *one-size-fits-all* answer to this.|Usually in negative sentences.|Explain why one rule can't work for every student.
silver bullet|idiom|SIL-ver BUUL-it|a simple, perfect answer to a hard problem|AI isn't a *silver bullet* for every business.|Nearly always negative: "There's no silver bullet".|Name a problem that has no easy answer.
back to the drawing board|idiom|BAK tuh thuh DRAW-ing bord|time to start planning again, because the first plan failed|They hated the design, so it's *back to the drawing board*.|Often said with a sigh or a smile.|Tell your team that the first idea didn't work.
pull the plug|idiom|PUUL thuh PLUG|to stop a project or an activity completely|They *pulled the plug* on the app after a year.|Pattern: pull the plug on something.|Talk about a project or a show that was stopped.
jump on the bandwagon|idiom|JUMP on thuh BAND-wag-un|to do something only because it's popular|Every company is *jumping on the AI bandwagon*.|It's a little critical.|Name a trend that everyone seems to follow.
behind the scenes|idiom|bih-HYND thuh SEENZ|in a place or way that most people don't see|A lot of work happens *behind the scenes*.|It comes from the theatre.|Describe the hidden work in your job.
reinvent the wheel|idiom|ree-in-VENT thuh WEEL|to waste time making something that already exists|Use the template. Don't *reinvent the wheel*.|Usually negative: "There's no need to reinvent the wheel".|Suggest using something that's already been made.
cut your losses|idiom|KUT yor LOSS-iz|to stop something that's failing before it gets worse|It's time to *cut our losses* and sell.|Change "your" to fit the person.|Talk about something you should have stopped sooner.
spearhead|verb|SPEER-hed|to lead a project or a change|She *spearheaded* the move to electric vans.|Strong and positive. Good on a CV.|Describe a change you'd like to lead.
expedite|verb|EK-spuh-dyte|to make something happen faster|Is there any way to *expedite* the delivery?|Formal. In speech, "speed up" is more natural.|Ask a company to send your order sooner.
consolidate|verb|kun-SOL-ih-dayt|to join several things into one|We *consolidated* three reports into one.|Often with: debts, data, teams.|Name several things in your life you could join into one.
incentive|noun|in-SEN-tiv|something that makes you want to do something|A bonus is a good *incentive* to stay.|Pattern: an incentive to do something.|Say what would make people use cars less.
accountability|noun|uh-kown-tuh-BIL-ih-tee|the duty to explain and accept the results of your actions|There's no *accountability* when nobody owns the task.|You "hold someone accountable for" something.|Say how a team can make sure that jobs get done.
autonomy|noun|aw-TON-uh-mee|the freedom to make your own decisions|I love the *autonomy* I have in this job.|The adjective is "autonomous".|Say how much freedom you like to have at work.
turnover|noun|TURN-oh-ver|how often people leave a company and are replaced|High staff *turnover* costs a lot of money.|In British business, it also means total sales.|Explain why people might leave a company quickly.
overhead|noun|OH-ver-hed|the regular costs of running a business, such as rent|Working from home cut our *overhead*.|British speakers often say "overheads".|Name two regular costs of running a café.
benchmark|noun|BENCH-mark|a standard that you compare other things with|Their service is the *benchmark* for the whole industry.|It's also a verb: "We benchmark against our rivals".|Name a product that you compare others with.
proactive|adjective|proh-AK-tiv|acting before a problem happens, not after|Be *proactive* and call the client first.|The opposite is "reactive".|Describe a time you stopped a problem early.
micromanage|verb|MY-kroh-man-ij|to control every small detail of someone's work|Please don't *micromanage* me. I know what I'm doing.|Always negative.|Describe a boss who checks everything you do.
onboarding|noun|ON-bor-ding|the process of helping a new person start a job|Our *onboarding* takes about two weeks.|It's also used for new customers or app users.|Describe a good first day at a new job.
takeaway|noun|TAYK-uh-way|the main point to remember from a talk or a report|My main *takeaway* was to keep things simple.|In Britain, it also means food you buy to eat at home.|Give the main lesson from something you read or watched.
ramp up|phrasal verb|RAMP UP|to increase something steadily|We're *ramping up* production before the holidays.|Often with: production, hiring, spending.|Say what a shop does more of before a big holiday.
iron out|phrasal verb|EYE-ern OWT|to solve the last small problems|We're still *ironing out* a few details.|Often with: details, problems, differences.|Say what's left to fix before an event.
flesh out|phrasal verb|FLESH OWT|to add more detail to an idea or plan|Good idea. Can you *flesh it out* a bit?|Not "flush out", which means to force something to leave.|Take a simple idea and add three details.
gloss over|phrasal verb|GLOSS OH-ver|to avoid talking about something bad, or mention it too quickly|The report *glosses over* the real problem.|It suggests that someone is hiding something.|Describe an advert that hides the bad side of a product.
water down|phrasal verb|WAW-ter DOWN|to make something weaker or less strong|They *watered down* the proposal to please everyone.|The adjective is "watered-down".|Talk about an idea that lost its power after many changes.
fall through|phrasal verb|FAWL THROO|to fail to happen, for a plan or a deal|The deal *fell through* at the last minute.|There's no object: "the deal fell through", not "we fell it through".|Talk about a plan that didn't happen.
tie up loose ends|idiom|TY up LOOSS ENDZ|to finish the last small jobs|I need a day to *tie up loose ends* before my holiday.|"Loose" ends with an s sound, not a z sound.|List the last jobs you do before a break.
call the shots|idiom|KAWL thuh SHOTS|to be the person who makes the decisions|She owns the company, so she *calls the shots*.|Informal, but fine at work.|Say who makes the decisions in your family or team.
with all due respect|phrase|with AWL doo rih-SPEKT|used before you disagree strongly but politely|*With all due respect*, I don't think that's true.|Be careful. It can sound angry.|Disagree firmly with someone important.
I stand corrected|phrase|eye STAND kuh-REK-tid|I was wrong, and I accept it|It was 2019? Then *I stand corrected*.|A calm and slightly formal way to admit a mistake.|Someone proves that you were wrong. Accept it well.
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
look after|phrasal verb|LUUK AF-ter|to take care of someone or something|Can you *look after* my cat this weekend?|"Look for" means to search. "Look after" means to care for.|Ask a friend to care for your plants while you're away.
look for|phrasal verb|LUUK for|to try to find something|I'm *looking for* my keys again.|You "look for" something until you "find" it.|Say what you lose most often.
put on|phrasal verb|PUUT ON|to start wearing something|*Put on* a coat. It's cold.|"Put on" is the action. "Wear" is what you do after that.|Tell someone what to wear for a walk in the snow.
take off|phrasal verb|TAYK OFF|to remove clothes, or to leave the ground in a plane|Please *take off* your shoes at the door.|Both meanings are very common.|Say what you do when you get home.
try on|phrasal verb|TRY ON|to put on clothes to see if they fit|Can I *try on* these jeans?|With "it" or "them", split it: "try them on".|Ask for help in a clothes shop.
go on|phrasal verb|goh ON|to happen, or to continue|What's *going on* here?|"Go on!" can also mean "keep talking, I'm listening".|You hear a loud noise outside. Ask about it.
come over|phrasal verb|kum OH-ver|to visit someone at their home|Do you want to *come over* for dinner?|You "come over to" someone's place.|Invite a friend to your home.
get back|phrasal verb|get BAK|to return to a place|What time did you *get back* last night?|Say "get back home" or "get back from work".|Say when you usually return home, and what you do first.
be good at|phrase|bee GUUD at|to be able to do something well|She's really *good at* drawing.|It's "good at", not "good in". Use a noun or an -ing verb.|Name something you do well.
be tired of|phrase|bee TY-erd uv|to be bored or annoyed by something|I'm *tired of* waiting.|"Tired from" is about needing rest. "Tired of" is about being bored.|Name something you don't want to do any more.
right away|phrase|RYTE uh-WAY|immediately|I'll call her *right away*.|"Straight away" means the same in British English.|Promise to do something without waiting.
at least|phrase|at LEEST|not less than, or used to mention something good in a bad situation|We lost, but *at least* we had fun.|The opposite is "at most".|Describe a bad day, then say one good thing about it.
all of a sudden|phrase|AWL uv uh SUD-un|quickly, when you didn't expect it|*All of a sudden*, the lights went out.|It's great in stories. It means "suddenly".|Tell a short story with a surprise in it.
on purpose|phrase|on PUR-pus|because you wanted to, not by mistake|Sorry! I didn't do it *on purpose*.|The opposite is "by accident".|You broke something. Say it wasn't what you wanted.
by accident|phrase|by AK-sih-dunt|without planning to|I deleted the photo *by accident*.|It's "by accident", not "with accident".|Talk about something you did without meaning to.
have a good time|phrase|hav uh GUUD TYME|to enjoy yourself|Did you *have a good time* at the party?|"Have fun" means the same.|Ask a friend about their weekend.
throw away|phrasal verb|THROH uh-WAY|to put something in the bin|Don't *throw away* the box. We might need it.|"Throw out" means the same.|Name something you keep but should get rid of.
calm down|phrasal verb|KAHM DOWN|to become less angry, worried or excited|Take a deep breath and *calm down*.|The l is silent. Saying it to an angry person can make things worse.|Help a friend who's nervous before a flight.
slow down|phrasal verb|SLOH DOWN|to go or talk less quickly|Could you *slow down*, please? I missed that.|Very useful when someone speaks too fast.|Ask someone to speak more slowly.
would rather|phrase|wuud RATH-er|would prefer to|I *would rather* stay home tonight.|Use a simple verb: "I'd rather go", not "I'd rather to go".|Choose between a film at home and the cinema.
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
turn out|phrasal verb|TURN OWT|to have a result that you didn't expect|It *turned out* that we went to the same school.|Pattern: it turned out that, or it turned out to be.|Tell a story with a surprising ending.
get through|phrasal verb|get THROO|to reach the end of a difficult time|Music helped me *get through* the winter.|It also means to reach someone by phone.|Say what helps you in a hard week.
go through|phrasal verb|goh THROO|to experience something difficult|She's *going through* a tough time.|Often with: a divorce, a hard time, a lot.|Explain why a friend needs some kindness now.
go off|phrasal verb|goh OFF|to make a sudden loud noise, for an alarm or a bomb|My alarm didn't *go off* this morning.|An alarm "goes off" when it rings, not when it stops.|Explain why you were late today.
pass out|phrasal verb|PASS OWT|to become unconscious for a short time|It was so hot that he *passed out*.|"Faint" means the same.|Describe a very hot and crowded place.
pass away|phrasal verb|PASS uh-WAY|to die, said in a gentle way|Her grandfather *passed away* last year.|Kinder than "die". Use it when you talk to the family.|Say something kind to a person who lost someone.
get in shape|phrase|get in SHAYP|to become fit and healthy|I want to *get in shape* before the summer.|The opposite is "out of shape".|Make a simple plan to become fitter.
put on weight|phrase|puut on WAYT|to become heavier|I *put on weight* over the holidays.|"Gain weight" means the same. The opposite is "lose weight".|Say what habits make people heavier.
warm up|phrasal verb|WORM UP|to prepare your body for exercise, or to get warmer|Always *warm up* before you run.|"Warm" rhymes with "storm".|Explain how to get ready for exercise.
settle down|phrasal verb|SET-ul DOWN|to start living a quieter life in one place|They want to *settle down* and have kids.|To children, it means "be calm and quiet".|Say where you'd like to live for a long time.
settle for|phrasal verb|SET-ul for|to accept something that isn't quite what you wanted|The café had no tea, so I *settled for* water.|Often with "less": "Don't settle for less".|Talk about a time you accepted your second choice.
move in|phrasal verb|MOOV IN|to start living in a new home|We're *moving in* next weekend.|The opposite is "move out". You "move in with" a person.|Say what you'd do first in a new home.
look back on|phrasal verb|LUUK BAK on|to think about something in the past|I *look back on* those years with a smile.|Often with: my childhood, those days, that time.|Describe a time you like to remember.
think over|phrasal verb|THINK OH-ver|to consider something carefully before deciding|Can I *think it over* and call you tomorrow?|With "it", split the verb: "think it over".|Ask for time before you accept an offer.
talk someone into|phrasal verb|TAWK sum-wun IN-too|to persuade someone to do something|She *talked me into* joining the gym.|The opposite is "talk someone out of".|Talk about something a friend persuaded you to do.
back out|phrasal verb|BAK OWT|to decide not to do something you agreed to|He *backed out* the day before the trip.|Pattern: back out of something.|Talk about a time someone changed a plan too late.
give in|phrasal verb|giv IN|to finally agree after saying no|I *gave in* and bought him the toy.|"Give up" means to stop trying. "Give in" means to stop saying no.|Talk about a time you said yes in the end.
give away|phrasal verb|giv uh-WAY|to give something for free, or to tell a secret|I *gave away* most of my old books.|"Don't give away the ending!" means don't tell it.|Name something you'd be happy to give for free.
pick on|phrasal verb|PIK on|to treat one person unfairly again and again|The older kids used to *pick on* him.|Often about children at school.|Say what you'd do if you saw this at a school.
take up|phrasal verb|TAYK UP|to start a new hobby or activity|I *took up* running last year.|Use a noun or an -ing verb: "take up painting".|Name a hobby you'd like to start.
take it out on|idiom|TAYK it OWT on|to be unkind to someone because you're upset about something else|I know you're stressed, but don't *take it out on* me.|The person comes last: "He took it out on his brother".|Apologise for being rude after a bad day.
stick around|phrasal verb|STIK uh-ROWND|to stay in a place for longer|*Stick around* after class if you have questions.|Informal.|Ask a friend to stay a bit longer at a party.
stick up for|phrasal verb|STIK UP for|to defend someone who's being criticised|Thanks for *sticking up for* me back there.|"Stand up for" means the same.|Talk about a time you defended a friend.
get away with|phrasal verb|get uh-WAY with|to do something wrong and not be punished|He lied and *got away with* it.|Pattern: get away with a thing or doing a thing.|Name a small thing you did as a child without being caught.
get around to|phrasal verb|get uh-ROWND too|to finally find time to do something|I never *got around to* reading that book.|Use an -ing verb after it.|Name something you've been meaning to do for months.
get by|phrasal verb|get BY|to have just enough money or skill to manage|I can *get by* in French.|Pattern: get by on an amount of money.|Say how well you can manage in another language.
get out of|phrasal verb|get OWT uv|to avoid doing something you should do|He always tries to *get out of* washing up.|Use a noun or an -ing verb after it.|Name a job you always try to avoid.
come along|phrasal verb|kum uh-LONG|to go somewhere with someone|We're going to the beach. Want to *come along*?|Friendly and relaxed.|Invite a new neighbour to join you somewhere.
count on|phrasal verb|KOWNT on|to trust someone to help you or do something|You can *count on* me.|"Rely on" and "depend on" mean the same.|Name a person you can always trust, and say why.
miss out on|phrasal verb|MISS OWT on|to not get to enjoy something good|Come with us, or you'll *miss out on* all the fun.|"FOMO" means "fear of missing out".|Tell a friend why they should join you.
catch on|phrasal verb|KACH ON|to become popular, or to understand|The idea never really *caught on*.|For people: "She catches on quickly".|Name a trend that you thought would fail.
drop off|phrasal verb|DROP OFF|to take someone or something to a place and leave|I'll *drop* the kids *off* at school.|The opposite is "pick up".|Describe your trips on a busy morning.
set off|phrasal verb|SET OFF|to start a journey|We *set off* before sunrise.|Americans often say "head out" or "leave".|Describe the start of a long trip.
see someone off|phrasal verb|SEE sum-wun OFF|to go to a station or an airport to say goodbye|The whole family came to *see me off*.|The person goes in the middle.|Describe a goodbye at an airport.
check out|phrasal verb|CHEK OWT|to look at something interesting, or to leave a hotel|You should *check out* the new bakery.|Informal when it means "have a look at".|Recommend a place in your town.
dress up|phrasal verb|DRESS UP|to wear special or formal clothes|Do we need to *dress up* for dinner?|The opposite is "dress down".|Ask what to wear to a party.
wear off|phrasal verb|WAIR OFF|to slowly disappear, for a feeling or an effect|The painkiller is starting to *wear off*.|Often with: effect, excitement, pain.|Talk about something new that soon became normal.
run low on|phrase|RUN LOH on|to have only a little of something left|We're *running low on* coffee.|"Run out of" means there's nothing left.|Tell someone at home what you need to buy.
use up|phrasal verb|YOOZ UP|to finish all of something|Let's *use up* the vegetables before they go bad.|"Up" often means "completely": eat up, drink up.|Plan a meal with what's in your fridge.
fall for|phrasal verb|FAWL for|to start to love someone, or to believe a trick|I can't believe I *fell for* that joke.|The two meanings are very different, so listen for the context.|Talk about a trick that worked on you.
ask someone out|phrasal verb|ASK sum-wun OWT|to invite someone on a date|He finally *asked her out*.|Pattern: ask someone out to dinner, or on a date.|Give advice to a shy friend who likes someone.
put someone up|phrasal verb|PUUT sum-wun UP|to let someone sleep at your home|Can you *put me up* for a couple of nights?|Not the same as "put up with", which means to accept something annoying.|Ask a friend in another city for a place to sleep.
night owl|noun|NYTE owl|a person who likes to stay awake late|I'm a *night owl*, so I work best after ten.|The opposite is "an early bird".|Say when in the day you have the most energy.
early bird|noun|UR-lee burd|a person who gets up early|My dad's an *early bird*. He's up at five.|From the saying "The early bird catches the worm".|Describe someone who loves mornings.
couch potato|noun|KOWCH puh-tay-toh|a lazy person who watches a lot of TV|I was a total *couch potato* this weekend.|Usually a friendly joke. Be careful when you say it about others.|Describe a very lazy Sunday.
people person|noun|PEE-pul PUR-sun|someone who enjoys being with other people|You need to be a *people person* to do this job.|Useful in job interviews.|Say if this describes you, and give a reason.
down-to-earth|adjective|DOWN tuh URTH|practical and friendly, not proud|She's famous, but really *down-to-earth*.|A nice compliment.|Describe someone important who acts like a normal person.
easy-going|adjective|EE-zee GOH-ing|relaxed and not easily upset|My flatmate is very *easy-going*.|"Laid-back" is close in meaning.|Describe the perfect person to travel with.
clumsy|adjective|KLUM-zee|often dropping or breaking things by accident|I'm so *clumsy*. That's my third broken cup.|For people and for movements.|Talk about something you broke by accident.
bossy|adjective|BOSS-ee|always telling other people what to do|My sister was very *bossy* as a child.|Negative. A "strong leader" is the positive version.|Describe someone who gives too many orders.
moody|adjective|MOO-dee|often changing from happy to sad or angry|He gets *moody* when he's hungry.|"Moody" isn't the same as "in a good mood".|Say what puts you in a bad mood.
nosy|adjective|NOH-zee|too interested in other people's private lives|Our neighbour is a bit *nosy*.|From "nose". "Curious" is the positive word.|Describe a neighbour who asks too many questions.
cosy|adjective|KOH-zee|warm, comfortable and relaxing|It's a *cosy* little café with an open fire.|Americans write "cozy".|Describe your favourite place to be on a cold day.
handy|adjective|HAN-dee|useful, or close and easy to reach|A torch might come in *handy*.|To "come in handy" means to be useful one day.|Name a small thing that's always useful on a trip.
stuffed|adjective|STUFT|very full after eating|No dessert for me, thanks. I'm *stuffed*.|Informal. "I'm full" is safer with people you don't know.|Say no to more food after a big meal.
jet lag|noun|JET lag|tiredness after flying across time zones|It took me three days to get over the *jet lag*.|The adjective is "jet-lagged".|Give a tip for feeling better after a long flight.
homesick|adjective|HOHM-sik|sad because you're away from home|I felt *homesick* during my first month abroad.|It isn't an illness.|Say what you'd miss most if you moved away.
bargain|noun|BAR-gun|something you buy for less than its usual price|These shoes were a real *bargain*.|As a verb, it means to argue about a price.|Talk about the best thing you ever bought cheaply.
hassle|noun|HASS-ul|something annoying because it takes effort|Parking there is such a *hassle*.|Often with: such a, not worth the.|Name something simple that's always annoying to do.
chore|noun|CHOR|a boring job that you have to do often, usually at home|Ironing is my least favourite *chore*.|You "do" chores. Household chores are cleaning, washing and so on.|Say which jobs you do at home, and which one you hate.
getaway|noun|GET-uh-way|a short holiday|We need a weekend *getaway*.|Often with: weekend, quick, romantic.|Plan a perfect short trip.
get-together|noun|GET tuh-geth-er|a small, informal party or meeting|We're having a little *get-together* on Saturday.|The verb has no hyphen: "Let's get together".|Invite people to something small at your home.
in a hurry|phrase|in uh HUR-ee|needing to do something quickly|Sorry, I can't talk. I'm *in a hurry*.|"In a rush" means the same.|Someone stops you in the street, but you're late. Reply.
for a change|phrase|for uh CHAYNJ|to do something different from usual|Let's walk *for a change*.|It can be a joke: "You're early for a change!"|Suggest doing something different this weekend.
on second thoughts|phrase|on SEK-und THAWTS|used when you change your mind|*On second thoughts*, I'll have the soup.|Americans say "on second thought", with no s.|Order food, then change your mind.
now and then|phrase|NOW und THEN|sometimes, but not often|I still see him *now and then*.|"From time to time" means the same.|Name something you do only sometimes.
for good|phrase|for GUUD|forever|She's leaving the city *for good*.|It has nothing to do with being good.|Name a habit you'd like to stop forever.
back and forth|phrase|BAK und FORTH|in one direction and then the other, many times|We went *back and forth* about the colour for weeks.|It works for movement, messages and decisions.|Talk about a decision that took a long time.
the other day|phrase|thee UTH-er DAY|a few days ago|I saw your brother *the other day*.|Use it with the past tense. You don't need the exact day.|Talk about something funny that happened recently.
in no time|phrase|in NOH TYME|very quickly|You'll learn it *in no time*.|Good for encouraging someone.|Tell a beginner that they'll improve quickly.
by heart|phrase|by HART|so well that you can say it from memory|I still know that poem *by heart*.|Pattern: know or learn something by heart.|Name a song or a number you'll never forget.
have a word with|phrase|hav uh WURD with|to talk to someone for a short time, often about a problem|Can I *have a word with* you after lunch?|"Have words with" someone means to argue.|Ask to speak to a teacher about your child.
make a fuss|phrase|mayk uh FUSS|to complain or get excited about something small|Please don't *make a fuss*. It's only a scratch.|Pattern: make a fuss about something. To "make a fuss of" someone is to be very kind.|Describe someone who complains about small things.
make fun of|phrase|mayk FUN uv|to laugh at someone in an unkind way|Don't *make fun of* his accent.|To "have fun with" someone is different. That's nice.|Tell a child why they shouldn't laugh at someone.
pull someone's leg|idiom|PUUL sum-wunz LEG|to joke by telling someone something untrue|You won the lottery? You're *pulling my leg*!|Always friendly, never cruel.|React to a friend's story that can't be true.
jump the queue|idiom|JUMP thuh KYOO|to go in front of people who were waiting before you|Excuse me, please don't *jump the queue*.|British. Americans say "cut in line".|Someone goes in front of you at a shop. Say something polite.
have butterflies in my stomach|idiom|hav BUT-er-flyze in my STUM-uk|to feel nervous before something important|I always *have butterflies in my stomach* before a talk.|"Stomach" ends with a k sound.|Say when you last felt very nervous.
get cold feet|idiom|get KOHLD FEET|to become too nervous to do something you planned|He *got cold feet* and cancelled the wedding.|Often about big decisions.|Talk about something you nearly didn't do.
be in the mood for|phrase|bee in thuh MOOD for|to want to have or do something now|Are you *in the mood for* pizza?|Use a noun or an -ing verb after it.|Say what you'd like to eat right now.
toss and turn|phrase|TOSS und TURN|to move around in bed because you can't sleep|I *tossed and turned* all night.|Often with "all night".|Describe a night when you slept badly.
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
a storm in a teacup|idiom|uh STORM in uh TEE-kup|a lot of worry or anger about something unimportant|They argued for an hour, but it was *a storm in a teacup*.|Americans say "a tempest in a teapot".|Describe a big argument about something small.
add insult to injury|idiom|ad IN-sult tuh IN-juh-ree|to make a bad situation even worse|We lost, and to *add insult to injury*, it rained all the way home.|Often used as "to add insult to injury".|Describe two bad things that happened one after the other.
at the drop of a hat|idiom|at thuh DROP uv uh HAT|immediately, without needing a reason|He'd fly to Italy *at the drop of a hat*.|It can be a compliment or a complaint.|Name something you'd always say yes to.
beat around the bush|idiom|BEET uh-ROWND thuh BUUSH|to avoid saying something directly|Don't *beat around the bush*. What happened?|British speakers also say "beat about the bush".|Ask someone to get to the point.
burn bridges|idiom|BURN BRIJ-iz|to end a relationship so badly that you can't go back|Leave the job politely. Don't *burn bridges*.|Often advice about leaving a job.|Give advice to someone who's leaving a job they hate.
burn the candle at both ends|idiom|BURN thuh KAN-dul at BOHTH ENDZ|to get very tired by staying up late and getting up early|You look tired. Have you been *burning the candle at both ends*?|It's about sleep and energy, not money.|Give advice to a friend who never rests.
clear the air|idiom|KLEER thee AIR|to talk honestly to end bad feelings|We had a long chat to *clear the air*.|It often follows an argument.|Start a talk with a friend after a disagreement.
cry over spilt milk|idiom|KRY oh-ver SPILT MILK|to be upset about something you can't change|The phone is broken. There's no use *crying over spilt milk*.|Usually with "no use" or "no point". Americans write "spilled".|Comfort someone who made a mistake last week.
cut someone some slack|idiom|KUT sum-wun sum SLAK|to be less strict with someone|*Cut him some slack*. It's his first day.|Informal. Often about beginners or tired people.|Defend someone who made a small mistake.
every cloud has a silver lining|idiom|EV-ree KLOWD haz uh SIL-ver LY-ning|there's something good in every bad situation|I missed the train, but met an old friend. *Every cloud has a silver lining*.|You can also just talk about "the silver lining".|Find the good side of a cancelled plan.
few and far between|idiom|FYOO und FAR bih-TWEEN|rare, or not happening often|Good parking spots here are *few and far between*.|It comes at the end: "Good ones are few and far between".|Name something good that's hard to find in your town.
get the wrong end of the stick|idiom|get thuh RONG END uv thuh STIK|to misunderstand a situation|I think you've *got the wrong end of the stick*.|Mostly British.|Talk about a time you completely misunderstood someone.
give someone the cold shoulder|idiom|GIV sum-wun thuh KOHLD SHOHL-der|to be unfriendly to someone on purpose|She's been *giving me the cold shoulder* all week.|Usually after an argument.|Describe someone who's angry but won't say why.
give someone the benefit of the doubt|idiom|GIV sum-wun thuh BEN-uh-fit uv thuh DOWT|to believe someone's story when you aren't sure|He says he was ill. Let's *give him the benefit of the doubt*.|The b in "doubt" is silent.|Defend a friend who arrived late with a strange excuse.
have a chip on your shoulder|idiom|hav uh CHIP on yor SHOHL-der|to be angry because you think life has treated you unfairly|He *has a chip on his shoulder* about not going to university.|Critical, so don't say it to someone's face.|Describe a film character who's always angry about the past.
jump to conclusions|idiom|JUMP tuh kun-KLOO-zhunz|to decide something before you know all the facts|Don't *jump to conclusions*. Let him explain.|Usually plural: "conclusions".|Talk about a time you judged something too quickly.
keep someone at arm's length|idiom|KEEP sum-wun at ARMZ LENGKTH|to avoid getting too close to someone|She *keeps everyone at arm's length*.|About feelings, not real distance.|Describe a person who's hard to get to know.
kill two birds with one stone|idiom|KIL TOO BURDZ with wun STOHN|to do two things with one action|I'll cycle to work and *kill two birds with one stone*.|Very common, and not violent in feeling.|Describe one action that solves two problems.
let sleeping dogs lie|idiom|LET SLEE-ping DOGZ LY|to leave an old problem alone, so it doesn't start again|I wanted to ask about the fight, but I *let sleeping dogs lie*.|"Lie" here means to be on the ground, not to say something false.|Give advice about bringing up an old argument.
make a mountain out of a molehill|idiom|mayk uh MOWN-tun owt uv uh MOHL-hil|to treat a small problem as if it were a big one|It's one typo. You're *making a mountain out of a molehill*.|A molehill is the small pile of earth that a mole makes.|Calm down a friend who worries too much.
move the goalposts|idiom|MOOV thuh GOHL-pohsts|to unfairly change the rules after someone has started|Every time I finish, he *moves the goalposts*.|From football. Often a complaint about a boss.|Complain about rules that keep changing.
not my cup of tea|idiom|NOT my KUP uv TEE|not something I like|Jazz is *not really my cup of tea*.|Polite. It's nearly always negative.|Say politely that you don't like a friend's favourite music.
off the beaten track|idiom|OFF thuh BEE-tun TRAK|far from the places most people visit|We found a village *off the beaten track*.|Americans say "off the beaten path".|Recommend a place that tourists don't know.
on thin ice|idiom|on THIN ICE|in a risky situation where one mistake means trouble|He's been late all week, so he's *on thin ice*.|You can also "skate on thin ice".|Warn a friend who keeps breaking the rules.
out of my depth|idiom|OWT uv my DEPTH|in a situation that's too difficult for me|I felt *out of my depth* in the advanced class.|From swimming in water that's too deep.|Talk about a time something was too hard for you.
put your foot in your mouth|idiom|PUUT yor FUUT in yor MOWTH|to say something embarrassing by mistake|I really *put my foot in my mouth* when I asked about her ex.|British speakers also say "put your foot in it".|Talk about something you wish you hadn't said.
see eye to eye|idiom|SEE EYE tuh EYE|to agree with someone|My dad and I don't *see eye to eye* on politics.|Usually negative. Pattern: see eye to eye with someone on something.|Name a topic you and a family member disagree about.
the tip of the iceberg|idiom|thuh TIP uv thee ICE-burg|a small part of a much bigger problem|These complaints are just *the tip of the iceberg*.|Often with "just" or "only".|Talk about a problem that's bigger than it looks.
through thick and thin|idiom|throo THIK und THIN|in good times and bad times|They stayed friends *through thick and thin*.|A warm phrase for speeches and cards.|Talk about someone who has always supported you.
walk on eggshells|idiom|WAWK on EG-shelz|to be very careful not to upset someone|I feel like I'm *walking on eggshells* around him.|About people who get angry easily.|Describe living with someone who's always in a bad mood.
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
have a good one|phrase|hav uh GUUD wun|have a nice day, said when you leave|Here's your change. *Have a good one*!|American and friendly. Reply "You too!"|Say goodbye to a shop worker.
see you around|phrase|SEE yoo uh-ROWND|goodbye, when you have no plan to meet|Nice talking to you. *See you around*!|If you have a plan, say "See you on Friday".|End a short chat with someone from your gym.
what do you mean?|phrase|wut doo yoo MEEN|please explain, because I don't understand|"It's complicated." "*What do you mean?*"|Say it gently. With a hard voice, it sounds angry.|Someone says something unclear. Ask them to explain.
how about|phrase|HOW uh-bowt|used to make a suggestion|*How about* Thai food tonight?|Use a noun or an -ing verb: "How about going out?"|Suggest a plan for Friday evening.
let's see|phrase|lets SEE|used while you think or check something|*Let's see*. I'm free on Tuesday or Thursday.|It gives you time to think, so you don't need "um".|Someone asks when you're free. Think aloud.
me neither|phrase|mee NEE-ther|used to agree with a negative sentence|"I don't like olives." "*Me neither*."|After a positive sentence, say "me too".|A friend says they can't swim. You can't either.
well done|phrase|wel DUN|used to praise someone for good work|You passed? *Well done*!|"Good job" is more common in America.|Praise a child who finished a puzzle.
congrats|phrase|kun-GRATS|a short, informal way to say congratulations|*Congrats* on the new job!|Pattern: congrats on something. In a formal card, use the long word.|A friend has just bought a house. Say something.
I have no idea|phrase|eye hav NOH eye-DEE-uh|I don't know at all|"Where's the remote?" "*I have no idea*."|Stronger than "I don't know".|Someone asks you for directions in a new city. Reply.
guess what|phrase|GESS WUT|used before you tell someone exciting news|*Guess what*! I got the tickets.|The other person usually answers "What?"|Tell a friend some good news.
so what?|phrase|soh WUT|it doesn't matter|"He's older than you." "*So what?*"|It can sound rude, so be careful with your voice.|Someone says your hobby is strange. Reply.
just kidding|phrase|just KID-ing|I was only joking|I ate your cake. *Just kidding*!|In messages, people write "jk".|Say something shocking, then say it's a joke.
I'd love to|phrase|ide LUV too|yes, that would make me happy|"Do you want to join us?" "*I'd love to*!"|To say no nicely: "I'd love to, but I can't".|Accept an invitation to dinner.
after you|phrase|AF-ter YOO|please go first|*After you*. I'm not in a hurry.|Polite at doors and in lifts.|You and a stranger reach a door together. Say something.
lucky you|phrase|LUK-ee YOO|you're lucky, and I wish I had that too|Two weeks in Greece? *Lucky you*!|Usually friendly, sometimes a little jealous.|A friend has a day off tomorrow. React.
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
I'm dying to|phrase|ime DY-ing too|I really want to|*I'm dying to* see that film.|An exaggeration. For things, say "I'm dying for a coffee".|Name a place you really want to visit.
I can't wait to|phrase|eye KANT WAYT too|I'm very excited about doing something|*I can't wait to* see you!|For things, use "for": "I can't wait for summer".|Say what you're excited about this month.
I could use|phrase|eye kuud YOOZ|I'd really like, or I need|*I could use* a holiday.|Mostly American. British speakers say "I could do with".|Say what you need after a long week.
I'm running on empty|idiom|ime RUN-ing on EMP-tee|I have no energy left|I've slept three hours, so *I'm running on empty*.|From a car with no fuel.|Describe the most tired you've been this year.
I'm stuck|phrase|ime STUK|I can't move, or I can't continue|*I'm stuck* on question four.|Stuck "in" traffic, stuck "on" a problem.|Ask for help with a difficult puzzle.
I'm over it|phrase|ime OH-ver it|I don't care about it or feel sad about it any more|We broke up last year, but *I'm over it*.|It can also mean "I'm bored of this".|Talk about a trend you're tired of.
I'm out|phrase|ime OWT|I don't want to take part, or I'm leaving|If it costs fifty pounds, *I'm out*.|The opposite is "I'm in".|Leave a plan that has become too expensive.
I'm just saying|phrase|ime just SAY-ing|it's only my opinion, so don't be angry|You could have called. *I'm just saying*.|Often said after a small criticism.|Give a friend some advice they didn't ask for.
I'm just looking|phrase|ime just LUUK-ing|I don't need help, thank you|"Can I help you?" "*I'm just looking*, thanks."|The normal answer to a shop worker.|A shop worker offers help, but you don't need it.
I figured|phrase|eye FIG-yerd|I thought so, or I guessed it|"He's not coming." "Yeah, *I figured*."|American. You can also say "I figured that you knew".|Someone tells you news that you already guessed.
I bet|phrase|eye BET|I'm fairly sure, or I believe you|"That was scary." "*I bet*!"|Pattern: I bet he's late again. No money is involved.|A friend says their trip was tiring. Reply.
I doubt it|phrase|eye DOWT it|I don't think so|"Will he say sorry?" "*I doubt it*."|The b is silent.|Someone asks if it'll snow in July. Reply.
I swear|phrase|eye SWAIR|I promise that it's true|*I swear* I locked the door.|It's strong, so use it with friends. "Swear" also means to use bad words.|Tell a strange but true story.
I hear you|phrase|eye HEER yoo|I understand how you feel|*I hear you*. I'd be angry too.|It shows sympathy, even if you don't agree.|A colleague complains about too many meetings. Reply.
I'll pass|phrase|ile PASS|I don't want to join in this time|"Karaoke tonight?" "*I'll pass*, but have fun."|Relaxed. For formal invitations, say "I'm afraid I can't".|Say no to a plan you don't like.
I'll let you go|phrase|ile LET yoo GOH|a polite way to end a phone call|You sound busy, so *I'll let you go*.|It means "I want to stop now", but sounds kind.|End a long call with a relative.
I'll keep you posted|phrase|ile KEEP yoo POHS-tid|I'll tell you when there's news|No answer yet. *I'll keep you posted*.|Good at work and with friends.|A friend asks about your job application. Reply.
let's call it even|phrase|lets KAWL it EE-vun|nobody owes anything now|You paid for lunch and I got the tickets. *Let's call it even*.|Used when two debts or favours are about equal.|You and a friend both paid for something. Settle it.
let it go|phrase|LET it GOH|stop worrying or being angry about it|It was years ago. *Let it go*.|To "let go of" something can also be physical.|Give advice to someone who's still angry about a small thing.
look who's talking|phrase|LUUK hooz TAW-king|you do the same thing yourself|"You're always late." "*Look who's talking*!"|A joke between friends. It can start an argument.|A messy friend says your room is messy. Reply.
look on the bright side|idiom|LUUK on thuh BRYTE SYDE|try to see the good part of a bad situation|*Look on the bright side*. You won't have to get up early.|Pattern: look on the bright side, not "at".|Cheer up a friend whose trip was cancelled.
leave it to me|phrase|LEEV it tuh MEE|I'll do it, so don't worry|The cake? *Leave it to me*.|Confident and helpful.|Offer to organise a friend's birthday.
you've got this|phrase|yoov GOT THIS|you can do it|Take a deep breath. *You've got this*.|Said just before something difficult.|Encourage a friend before an exam.
you're on|phrase|yor ON|I accept your challenge|"I bet I can beat you." "*You're on*!"|For games, bets and challenges.|A friend says they can run faster than you. Reply.
you name it|phrase|yoo NAYM it|anything you can think of|They sell shoes, bags, hats, *you name it*.|It comes at the end of a list.|Describe a shop that sells everything.
you got me|phrase|yoo GOT mee|I don't know, or you've caught me|"Why did he do that?" "*You got me*."|It can also mean your joke worked on me.|Someone asks a question that nobody can answer.
your call|phrase|yor KAWL|you decide|Beach or mountains? *Your call*.|Short for "It's your call".|Let a friend choose the restaurant.
that's on me|phrase|thats on MEE|that was my fault|I forgot to tell you. *That's on me*.|"It's on me" can also mean "I'll pay", so listen for the context.|Accept that a mistake was yours.
that figures|phrase|that FIG-yerz|I'm not surprised|"He forgot again." "*That figures*."|Usually about something bad.|React to news that was easy to guess.
that's a relief|phrase|thats uh rih-LEEF|I'm glad, because I was worried|You found your passport? *That's a relief*.|You can also say "What a relief!"|The doctor says you're fine. React.
that'll do|phrase|THAT-ul DOO|that's enough|"More sugar?" "No, *that'll do*, thanks."|To a child, it means "stop it now".|Someone is pouring your drink. Tell them to stop.
the more the merrier|idiom|thuh MOR thuh MAIR-ee-er|extra people are welcome|Bring your sister. *The more the merrier*!|Used when someone asks to bring a guest.|A friend asks to bring two more people. Reply.
better safe than sorry|idiom|BET-er SAYF thun SOR-ee|it's wiser to be careful|Take the umbrella. *Better safe than sorry*.|Said when you do something extra to avoid a problem.|Explain why you always arrive early at the airport.
better luck next time|phrase|BET-er LUK NEKST tyme|I hope you succeed when you try again|You didn't win? *Better luck next time*!|For small things, not for real tragedies.|Comfort a friend who lost a game.
what's the deal with|phrase|wuts thuh DEEL with|used to ask for an explanation of something strange|*What's the deal with* the new parking rules?|Informal, and sometimes a complaint.|Ask about something strange in your building.
what are the odds?|phrase|wut ar thee ODZ|what a surprising coincidence|We have the same birthday! *What are the odds?*|"Odds" means the chance of something happening.|You meet a neighbour on holiday abroad. React.
what's the rush?|phrase|wuts thuh RUSH|why are you hurrying?|Sit down and finish your tea. *What's the rush?*|Friendly, if you say it softly.|A guest wants to leave early. Ask them to stay.
who knows|phrase|HOO NOHZ|nobody can say|*Who knows*? Maybe we'll move abroad one day.|It isn't a real question.|Talk about your life in twenty years.
says who?|phrase|SEZ HOO|I don't believe that, so who told you?|"You can't park here." "*Says who?*"|It can sound rude to a stranger.|A friend says coffee is bad for you. Reply.
since when?|phrase|SINSS WEN|I'm surprised, because this is new to me|"I'm a vegetarian." "*Since when?*"|It shows surprise or doubt.|A friend who hates sport joins a gym. React.
not necessarily|phrase|not ness-uh-SAIR-uh-lee|maybe not, or not always|"So expensive means better?" "*Not necessarily*."|A polite way to disagree.|Someone says rich people are always happy. Reply.
pretty much|phrase|PRIT-ee MUCH|almost completely|I'm *pretty much* finished.|It can be a full answer: "Are you ready?" "Pretty much."|Say how much of a task you've done.
-ish|suffix|ISH|about, or a little|Let's meet at seven*-ish*.|Add it to numbers, colours and ages: "greenish", "fortyish".|Suggest a time to meet that isn't exact.
a ton of|phrase|uh TUN uv|a very large amount of|I have *a ton of* laundry to do.|"Tons of" means the same. Informal.|Say what you have too much of at home.
way too|phrase|WAY too|much more than is good|This bag is *way too* heavy.|"Way" makes "too" stronger. It's informal.|Complain about the size of a meal.
by any chance|phrase|by EN-ee CHANSS|used to make a question more polite|Do you have a charger, *by any chance*?|It goes at the end or in the middle.|Ask a stranger for a pen.
no offence|phrase|noh uh-FENSS|I don't want to upset you|*No offence*, but that hat doesn't suit you.|A criticism usually follows it. Americans write "offense".|Tell a friend gently that their cooking needs salt.
bless you|phrase|BLESS yoo|said when someone sneezes|"Achoo!" "*Bless you*!"|Answer "Thank you". It isn't only for religious people.|Someone next to you sneezes. Say something, then start a chat.
hands down|phrase|HANDZ DOWN|easily, or without any doubt|It's *hands down* the best pizza in town.|It goes with "the best", "the worst" or "win".|Name the best film you've ever seen.
my hands are tied|idiom|my HANDZ ar TYDE|I can't help, because the rules stop me|I'd like to give you a refund, but *my hands are tied*.|A polite way to refuse.|Refuse a request because of a company rule.
big time|phrase|BIG TYME|very much, or to a large degree|I messed up *big time*.|It goes at the end of the sentence.|Talk about a big mistake you made.
from what I hear|phrase|frum wut eye HEER|used for information that other people told you|*From what I hear*, the course is really hard.|It shows that you aren't completely sure.|Share something you've heard about a new restaurant.
last but not least|phrase|LAST but not LEEST|used before the final person or thing on a list|And *last but not least*, thanks to my parents.|Common in speeches and introductions.|Thank three people for their help.
wait and see|phrase|WAYT und SEE|be patient until something happens|Will it work? We'll have to *wait and see*.|To a child, it means "it's a surprise".|Someone asks who'll win the election. Reply.
come on|phrase|kum ON|used to hurry, encourage or disagree with someone|*Come on*, we're going to be late!|Your voice changes the meaning completely.|Get a slow friend out of the house.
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
I'll cross that bridge when I come to it|idiom|ile KROSS that BRIJ wen eye KUM too it|I'll worry about that problem if it happens|What if they say no? *I'll cross that bridge when I come to it*.|Change "I" to "we" for a group.|Someone asks about a problem far in the future. Reply.
in a nutshell|idiom|in uh NUT-shel|in a few words|*In a nutshell*, we need more money.|It goes before or after a short summary.|Explain your favourite film in one sentence.
it's not rocket science|idiom|its NOT ROK-it SY-unss|it isn't difficult to understand|Just follow the recipe. *It's not rocket science*.|It can sound rude to someone who's struggling.|Tell a nervous friend that cooking rice is easy.
it goes without saying|phrase|it GOHZ with-OWT SAY-ing|it's so clear that nobody needs to say it|*It goes without saying* that you're always welcome.|Pattern: it goes without saying that.|Tell a friend something they surely already know.
let's face it|phrase|lets FAYSS it|we have to accept the truth|*Let's face it*, we're not going to win.|Used before an unpleasant truth.|Admit something that nobody wants to say.
long shot|idiom|LONG SHOT|something that probably won't succeed|It's a *long shot*, but I'll apply anyway.|"Not by a long shot" means "not at all".|Talk about something you tried with little hope.
make no mistake|phrase|MAYK NOH mih-STAYK|used to show that you're very serious|*Make no mistake*, this will be hard.|Strong, and common in speeches.|Warn someone about a difficult job.
mind you|phrase|MYND yoo|used to add something that changes what you just said|The food was great. *Mind you*, it wasn't cheap.|Mostly British. "Then again" is close in meaning.|Praise a holiday, then add one bad point.
no hard feelings|phrase|noh HARD FEE-lingz|I'm not angry with you|You won fairly. *No hard feelings*.|Said after a competition, a refusal or an argument.|You turned down a friend's idea. Stay friends.
par for the course|idiom|PAR for thuh KORSS|normal and expected, usually about something bad|He was late again, but that's *par for the course*.|From golf.|Describe an annoying thing that always happens.
pull yourself together|idiom|PUUL yor-self tuh-GETH-er|to control your feelings and start to act calmly|I cried for a minute, then *pulled myself together*.|As an order, it can sound harsh.|Talk about a time you had to be strong.
let me put it this way|phrase|let mee PUUT it THIS WAY|used before you explain something more clearly or carefully|Is he a good cook? *Let me put it this way*: we order pizza a lot.|Often used to avoid saying something rude.|A friend asks about a terrible film. Answer carefully.
rain on someone's parade|idiom|RAYN on sum-wunz puh-RAYD|to spoil someone's happy moment|I hate to *rain on your parade*, but the shop is closed.|Often with "I hate to" or "I don't want to".|Give bad news to someone who's very excited.
scratch that|phrase|SKRACH THAT|forget what I just said|Let's meet at five. *Scratch that*, make it six.|Useful when you correct yourself.|Give an instruction, then change it.
sleep like a log|idiom|SLEEP lyke uh LOG|to sleep very well and deeply|I *slept like a log* last night.|"Sleep like a baby" means the same.|Describe your best night's sleep.
speak of the devil|idiom|SPEEK uv thuh DEV-ul|said when the person you're talking about suddenly arrives|*Speak of the devil*! We were just talking about you.|Friendly, not an insult. British speakers also say "talk of the devil".|Your friend walks in while you're talking about them.
steal someone's thunder|idiom|STEEL sum-wunz THUN-der|to take the attention away from someone else|I didn't want to *steal her thunder*, so I kept my news quiet.|Often about weddings, parties and good news.|Explain why you didn't share your news at a party.
stay in your lane|idiom|STAY in yor LAYN|mind your own business|He gave the chef advice, and she told him to *stay in his lane*.|It's rude as an order. It comes from driving.|Describe someone who gives advice about things they don't know.
the jury's still out|idiom|thuh JOOR-eez stil OWT|nobody has decided yet|*The jury's still out* on whether it works.|Pattern: the jury's still out on something.|Talk about a new technology that might not be good.
the last thing I need|phrase|thuh LAST thing eye NEED|something I really don't want now|*The last thing I need* is another meeting.|It means "don't want", not "need at the end".|Complain about one more problem on a bad day.
it takes two to tango|idiom|it tayks TOO tuh TANG-goh|both people are responsible|Don't just blame him. *It takes two to tango*.|About arguments, deals and relationships.|Two friends argue and blame each other. Comment.
think twice|phrase|THINK TWYSS|to consider something carefully before you do it|I'd *think twice* before lending him money.|A gentle warning. Pattern: think twice about or before doing something.|Warn a friend about buying a very old car.
time will tell|idiom|TYME wil TEL|we'll know the answer in the future|Was it the right choice? Only *time will tell*.|Often with "only".|Talk about a decision whose result you don't know yet.
touch a nerve|idiom|TUCH uh NURV|to upset someone by mentioning a sensitive subject|I think I *touched a nerve* when I asked about his job.|"Hit a nerve" means the same.|Describe a question that made someone go quiet.
two can play at that game|idiom|TOO kun PLAY at that GAYM|I can do the same bad thing to you|He ignored my call? *Two can play at that game*.|A threat, often said as a joke.|A friend plays a trick on you. Reply.
under the radar|idiom|UN-der thuh RAY-dar|without being noticed|The band stayed *under the radar* for years.|Often with: fly, stay, slip.|Recommend a good film that few people know.
up for grabs|idiom|UP for GRABZ|available for anyone who wants it|There's one last ticket *up for grabs*.|For jobs, prizes, seats and food.|Offer the last slice of cake to a group.
when push comes to shove|idiom|wen PUUSH kumz tuh SHUV|when the situation becomes serious and you have to act|*When push comes to shove*, she always helps.|"Shove" rhymes with "love".|Say who you'd trust in an emergency.
you can't have it both ways|idiom|yoo KANT hav it BOHTH WAYZ|you must choose, because you can't have two opposite things|You want a big house and low rent? *You can't have it both ways*.|Close to "You can't have your cake and eat it".|A friend wants more money and less work. Reply.
you're preaching to the choir|idiom|yor PREE-ching tuh thuh KWY-er|you're telling me something I already agree with|Exercise is important? *You're preaching to the choir*.|British speakers often say "preaching to the converted".|Someone tells you that learning English is useful. Reply.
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
accomplish|verb|uh-KOM-plish|to succeed in doing something|We *accomplished* a lot today.|Use it instead of "do" when you're proud of the result.|Name three things you finished this week.
acquire|verb|uh-KWY-er|to get or learn something|She *acquired* a good knowledge of Spanish.|Often with: skills, knowledge, a company.|Say how you got your most useful skill.
admire|verb|ud-MY-er|to respect and like someone for what they do|I *admire* people who can stay calm.|Pattern: admire someone for something.|Name someone you respect, and say why.
affordable|adjective|uh-FOR-duh-bul|cheap enough for most people to buy|It's hard to find *affordable* housing here.|More positive than "cheap", which can mean low quality.|Recommend a good place to eat that isn't expensive.
ambitious|adjective|am-BISH-us|wanting very much to succeed, or difficult to achieve|That's an *ambitious* plan for one week.|For people and for plans.|Describe your biggest goal.
approach|noun|uh-PROHCH|a way of doing something or thinking about it|Let's try a different *approach*.|Pattern: an approach to something.|Suggest a new way to learn vocabulary.
appropriate|adjective|uh-PROH-pree-it|right for a particular situation|Jeans aren't *appropriate* for a funeral.|Pattern: appropriate for a person or an event.|Say what clothes suit a job interview.
approximate|adjective|uh-PROK-suh-mit|close to the exact number, but not exact|What's the *approximate* cost?|The adverb is very common: "approximately ten people".|Give a rough number for the people in your town.
attentive|adjective|uh-TEN-tiv|listening or watching carefully, or taking good care of people|The waiters were friendly and *attentive*.|Pattern: attentive to someone's needs.|Describe a teacher or a doctor who really listened.
aware|adjective|uh-WAIR|knowing that something exists or is happening|Are you *aware* of the new rules?|Pattern: aware of something, or aware that.|Tell someone about a danger they may not know.
beneficial|adjective|ben-uh-FISH-ul|having a good effect|A short walk is *beneficial* after lunch.|Pattern: beneficial to or for someone.|Name a habit that's good for your health.
bold|adjective|BOHLD|brave and confident, or strong and easy to see|Quitting her job was a *bold* move.|Often with: move, decision, colour.|Describe a brave decision that you or someone else made.
brief|adjective|BREEF|short in time or in length|Can I ask you a *brief* question?|"In brief" means "in a few words".|Give a very short introduction of yourself.
capable|adjective|KAY-puh-bul|having the skill or strength to do something|She's *capable* of running the whole team.|Pattern: capable of doing something, not "capable to do".|Name something you can do that surprises people.
cautious|adjective|KAW-shus|careful to avoid danger or mistakes|He's a *cautious* driver.|The noun is "caution". It's about risk, not detail.|Say when it's wise to be careful with money.
commitment|noun|kuh-MIT-munt|a promise, or the energy and time you give to something|Having a dog is a big *commitment*.|Pattern: a commitment to something.|Talk about something that takes a lot of your time.
complex|adjective|KOM-pleks|made of many parts, and hard to understand|It's a *complex* problem with no easy answer.|More formal than "complicated".|Name a subject that's hard to explain simply.
conventional|adjective|kun-VEN-shuh-nul|normal and traditional|They chose not to have a *conventional* wedding.|The opposite is "unconventional".|Describe something you do differently from most people.
cope|verb|KOHP|to manage in a difficult situation|How do you *cope* with stress?|Pattern: cope with something, not "cope up with".|Say what helps you on a stressful day.
decisive|adjective|dih-SY-siv|able to make decisions quickly and firmly|A good captain has to be *decisive*.|The opposite is "indecisive".|Say if you choose quickly or slowly in a restaurant.
dedicated|adjective|DED-ih-kay-tid|working hard at something because you care about it|She's a *dedicated* nurse.|Pattern: dedicated to something.|Describe someone who loves their work.
determined|adjective|dih-TUR-mind|refusing to let anything stop you|I'm *determined* to finish this course.|Pattern: determined to do something.|Name a goal you won't give up.
diverse|adjective|dy-VURSS|including many different types of people or things|London is a very *diverse* city.|The noun is "diversity".|Describe the mix of people or food where you live.
eager|adjective|EE-ger|wanting very much to do something|The kids were *eager* to open their presents.|Pattern: eager to do something.|Say what you always look forward to learning about.
efficient|adjective|ih-FISH-unt|working well without wasting time, money or energy|The trains here are fast and *efficient*.|"Effective" means it works. "Efficient" means it wastes nothing.|Describe how you save time in the morning.
enormous|adjective|ih-NOR-mus|extremely large|They live in an *enormous* house.|No "very": say "absolutely enormous".|Describe the biggest thing you've ever seen.
essential|adjective|ih-SEN-shul|completely necessary|A good map is *essential* in the mountains.|Pattern: essential for or to something.|Name three things you must take on a trip.
expand|verb|ik-SPAND|to become bigger, or make something bigger|The company is *expanding* into Asia.|"Expand on" an idea means to say more about it.|Say how a small shop could grow.
fascinating|adjective|FASS-uh-nay-ting|extremely interesting|I found the documentary *fascinating*.|The c is silent. The thing is fascinating. You are fascinated.|Tell someone about a topic you find very interesting.
frustrating|adjective|FRUSS-tray-ting|making you annoyed because you can't do what you want|It's *frustrating* when the internet is slow.|The thing is frustrating. You are frustrated.|Describe something that annoys you when you're trying to work.
generous|adjective|JEN-er-us|happy to give money, time or help|It was *generous* of you to pay for everyone.|Pattern: generous with something, or generous of someone.|Talk about the kindest gift you've received.
gradual|adjective|GRAJ-oo-ul|happening slowly, over a long time|There's been a *gradual* improvement in his health.|The adverb is "gradually".|Describe a slow change in your town.
gratitude|noun|GRAT-ih-tood|the feeling of being thankful|I'd like to express my *gratitude* for your help.|More formal than "thanks". You "express" or "show" it.|Thank a teacher in a formal way.
harsh|adjective|HARSH|unkind, or very hard to live in|That was a bit *harsh*. She did her best.|Often with: words, criticism, winter, light.|Talk about criticism that was too strong.
humble|adjective|HUM-bul|not thinking that you're better than others|He won three prizes, but he's still *humble*.|The opposite is "arrogant".|Describe a successful person who doesn't talk about it.
influence|noun|IN-floo-unss|the power to change how people think or act|My grandmother had a big *influence* on me.|Pattern: an influence on someone.|Name a person who shaped who you are.
innovative|adjective|IN-uh-vay-tiv|using new and clever ideas|It's an *innovative* way to save water.|Often with: design, product, solution.|Describe a clever invention you've seen.
intense|adjective|in-TENSS|very strong or extreme|The heat was *intense*.|For feelings, weather, training and people.|Describe the hardest week you've ever had.
investigate|verb|in-VESS-tih-gayt|to try to find out the truth about something|The police are *investigating* the theft.|No "about": say "investigate the problem".|Say how you'd find out who ate your lunch.
modest|adjective|MOD-ist|not talking much about your own success, or quite small|She's too *modest* to mention her prize.|Also for size: "a modest house".|Accept a compliment without sounding proud.
neglect|verb|nih-GLEKT|to not give something enough care or attention|I've *neglected* my garden this year.|Often with: your health, a duty, a child.|Name something you should take better care of.
obstacle|noun|OB-stuh-kul|something that makes it hard to reach a goal|Money was the biggest *obstacle*.|Pattern: an obstacle to something. You "overcome" it.|Name one thing that makes learning English hard.
optimistic|adjective|op-tuh-MISS-tik|expecting good things to happen|I'm *optimistic* about the new year.|Pattern: optimistic about something. The opposite is "pessimistic".|Say what you feel hopeful about.
peculiar|adjective|pih-KYOOL-yer|strange, often in a slightly unpleasant way|There's a *peculiar* smell in here.|"Peculiar to" means "found only in".|Describe a strange food or habit.
prevent|verb|prih-VENT|to stop something from happening|A helmet can *prevent* serious injuries.|Pattern: prevent someone from doing something.|Say how to avoid getting a cold.
productive|adjective|pruh-DUK-tiv|getting a lot of good work done|I'm most *productive* in the morning.|For people, days and meetings.|Describe your most useful day this week.
promising|adjective|PROM-ih-sing|likely to be good or successful in the future|The first results look *promising*.|Often with: start, career, young player.|Talk about a new idea or person that could do well.
remarkable|adjective|rih-MAR-kuh-bul|unusual in a way that gets attention and praise|She made a *remarkable* recovery.|Stronger than "very good".|Talk about something amazing that a person did.
resist|verb|rih-ZIST|to stop yourself from doing something you want to do|I couldn't *resist* a second slice.|Use an -ing verb: "I couldn't resist buying it".|Name a food you can never say no to.
sincere|adjective|sin-SEER|honest, and meaning what you say|Please accept my *sincere* apologies.|Letters often end with "Yours sincerely" in Britain.|Give a real apology for something.
spontaneous|adjective|spon-TAY-nee-us|done suddenly, without planning|We took a *spontaneous* trip to the coast.|Also for people who like to act without a plan.|Talk about something fun that you didn't plan.
struggle|verb|STRUG-ul|to find something very difficult|I *struggle* with maths.|Pattern: struggle with something, or struggle to do something.|Name something that's hard for you but easy for others.
supportive|adjective|suh-POR-tiv|giving help and encouragement|My family was very *supportive* when I moved.|Pattern: supportive of someone.|Describe how a good friend acts in a hard time.
temporary|adjective|TEM-puh-rair-ee|lasting for only a limited time|It's a *temporary* job for the summer.|The opposite is "permanent".|Talk about something in your life that won't last.
tempting|adjective|TEMP-ting|attractive, so that it's hard to say no|It's a *tempting* offer, but I like my job.|Often with: offer, idea, "It's tempting to".|Describe an offer you found hard to refuse.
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
abrupt|adjective|uh-BRUPT|sudden, or short and rude|The meeting came to an *abrupt* end.|For events and for the way people speak.|Describe something that ended too suddenly.
adamant|adjective|AD-uh-munt|refusing to change your opinion|He was *adamant* that he'd seen her.|Pattern: adamant that, or adamant about something.|Talk about a time someone wouldn't change their mind.
aesthetic|adjective|ess-THET-ik|connected with beauty or how something looks|The changes were purely *aesthetic*.|It's also a noun: "I love the aesthetic of this café".|Describe the look of a place you love.
affluent|adjective|AF-loo-unt|rich, with a high standard of living|They live in an *affluent* part of the city.|More formal than "rich". Often with: area, family, society.|Describe a wealthy area that you know.
aloof|adjective|uh-LOOF|not friendly or interested in other people|She seems *aloof*, but she's just shy.|It rhymes with "roof".|Describe someone who seemed cold when you first met.
amicable|adjective|AM-ih-kuh-bul|friendly, especially when there could be an argument|Their divorce was surprisingly *amicable*.|Often with: divorce, agreement, split.|Say how two people can end a business in a friendly way.
apprehensive|adjective|ap-rih-HEN-siv|worried about something in the future|I felt *apprehensive* before my first flight.|Pattern: apprehensive about something.|Talk about something that worried you before it happened.
assertive|adjective|uh-SUR-tiv|saying clearly and confidently what you want|You need to be more *assertive* in meetings.|Positive. "Aggressive" is the negative version.|Say no firmly but politely to extra work.
brevity|noun|BREV-ih-tee|the quality of being short in speech or writing|I appreciate the *brevity* of your emails.|From the same family as "brief".|Say why short messages are often better.
coerce|verb|koh-URSS|to force someone to do something by using threats|He said he was *coerced* into signing.|Pattern: coerce someone into doing something.|Explain the difference between asking someone and forcing them.
complacent|adjective|kum-PLAY-sunt|too satisfied with yourself, so you stop trying|We're winning, but we can't get *complacent*.|Always negative.|Warn a team that's winning not to relax.
condescending|adjective|kon-dih-SEN-ding|talking to people as if you're cleverer than them|His *condescending* tone annoyed everyone.|"Patronising" means the same.|Describe a person who explains things you already know.
conducive|adjective|kun-DOO-siv|making something likely to happen|An open office isn't *conducive* to deep work.|Always with "to". Often negative.|Describe the best place for you to study.
contentious|adjective|kun-TEN-shus|causing a lot of disagreement|Pay is always a *contentious* issue.|Often with: issue, topic, decision.|Name a topic that always starts an argument.
conundrum|noun|kuh-NUN-drum|a difficult problem or question|How to get experience without a job is a real *conundrum*.|Stronger and more interesting than "problem".|Describe a problem where every choice has a bad side.
debunk|verb|dee-BUNK|to show that a popular idea is false|The article *debunks* five myths about sleep.|Often with: myth, theory, claim.|Name a common belief that isn't true.
deem|verb|DEEM|to consider something in a particular way|The bridge was *deemed* unsafe.|Formal, and usually passive: "was deemed necessary".|Name something your school or office thought was important.
dire|adjective|DY-er|extremely serious or bad|The charity is in *dire* need of money.|Often with: need, consequences, warning.|Talk about something people need urgently.
disdain|noun|dis-DAYN|the feeling that someone or something isn't worth your respect|She looked at the food with *disdain*.|Pattern: disdain for something, or with disdain.|Describe a character who thinks they're better than others.
dwindle|verb|DWIN-dul|to slowly become smaller or fewer|Our savings are *dwindling*.|Often with: numbers, hopes, supplies.|Name something there's less of every year.
embark|verb|em-BARK|to start something new, big or important|She's about to *embark* on a new career.|Pattern: embark on something.|Describe a big change you'd like to begin.
enigma|noun|ih-NIG-muh|a person or thing that's hard to understand|After ten years, he's still an *enigma* to me.|The adjective is "enigmatic".|Describe a mysterious person from a book or real life.
entail|verb|en-TAYL|to involve something as a necessary part|What does the job *entail*?|A great question for job interviews.|Ask about the duties of a new job.
erratic|adjective|ih-RAT-ik|changing often and hard to predict|His sleep has been *erratic* since the baby came.|Often with: behaviour, driving, hours.|Describe weather or transport that you can't trust.
exemplary|adjective|ig-ZEM-pluh-ree|so good that others should copy it|Her behaviour was *exemplary*.|Formal. Often with: behaviour, work, service.|Praise a worker in a formal letter.
extravagant|adjective|ik-STRAV-uh-gunt|costing or using much more than you need|They had an *extravagant* wedding with 500 guests.|Often with: gift, lifestyle, party.|Say what you'd buy if money didn't matter.
fickle|adjective|FIK-ul|changing your mind or feelings too easily|Fans can be very *fickle*.|Also for weather, luck and fashion.|Talk about something people love today and forget tomorrow.
formidable|adjective|FOR-mih-duh-bul|so strong or difficult that it makes you a little afraid|She's a *formidable* opponent.|It shows respect as well as fear.|Describe a person or a task that seemed impossible to beat.
frugal|adjective|FROO-gul|careful to spend very little|My grandparents were very *frugal*.|More positive than "stingy" or "cheap".|Give three tips for spending less money.
gullible|adjective|GUL-uh-bul|believing things too easily|I was *gullible* enough to believe him.|Not a kind word to use about someone.|Talk about something silly you once believed.
imminent|adjective|IM-uh-nunt|going to happen very soon|The clouds suggest that rain is *imminent*.|Often with: danger, arrival, threat. Not "eminent", which means famous.|Describe the minutes before a big storm.
impeccable|adjective|im-PEK-uh-bul|perfect, with no mistakes|His timing was *impeccable*.|Often with: manners, timing, taste.|Describe someone who does something perfectly.
incessant|adjective|in-SESS-unt|continuing without stopping, in an annoying way|The *incessant* noise kept me awake.|Usually with something unpleasant: noise, rain, questions.|Complain about something that never stops.
indispensable|adjective|in-dih-SPEN-suh-bul|so important that you can't manage without it|My phone has become *indispensable*.|Pattern: indispensable to someone or for something.|Name one tool you couldn't live without.
inept|adjective|ih-NEPT|having no skill at something|I'm completely *inept* at drawing.|Pattern: inept at something. Stronger than "bad at".|Name something you're really bad at.
jeopardize|verb|JEP-er-dyze|to put something at risk|One mistake could *jeopardize* the whole deal.|The o is silent. British speakers often write "jeopardise".|Say what could put a friendship at risk.
lenient|adjective|LEE-nee-unt|less strict than expected when punishing someone|The judge was surprisingly *lenient*.|Pattern: lenient with or towards someone.|Compare a strict parent with a softer one.
nostalgia|noun|noss-TAL-juh|a sweet, slightly sad feeling about the past|That song fills me with *nostalgia*.|Pattern: nostalgia for something. The adjective is "nostalgic".|Name a smell or a song that takes you back in time.
novice|noun|NOV-iss|a person who's new to an activity|I'm still a *novice* at chess.|Pattern: a novice at something. The opposite is "expert".|Name something you've only just started to learn.
poignant|adjective|POYN-yunt|making you feel sad in a deep, touching way|The film ends with a *poignant* goodbye.|The g is silent.|Describe a scene in a film that made you emotional.
relentless|adjective|rih-LENT-liss|never stopping or becoming weaker|The heat was *relentless* all summer.|It can be positive: "relentless energy".|Describe someone who never stops trying.
reiterate|verb|ree-IT-uh-rayt|to say something again to make it clear|Let me *reiterate*: nobody is losing their job.|Formal. It already means "again", so don't say "reiterate again".|Repeat the most important rule of your workplace.
sceptical|adjective|SKEP-tih-kul|doubting that something is true or useful|I'm *sceptical* about miracle diets.|Pattern: sceptical about or of something. Americans write "skeptical".|Talk about an advert that you don't believe.
volatile|adjective|VOL-uh-tul|likely to change suddenly, often for the worse|Oil prices are very *volatile*.|For prices, situations and people. British speakers say "VOL-uh-tyle".|Describe a situation that could change at any moment.
whimsical|adjective|WIM-zih-kul|unusual in a playful and funny way|The café has a *whimsical* design with upside-down lamps.|The h is silent for most speakers.|Describe a children's book with funny, strange ideas.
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
const HEAR={'native-ish':'ish','say-record':'a record. to record.','say-leave-live':'to leave. to live.','rich-articulate':'to articulate','rich-advocate':'to advocate','work-address':'to address','chat-be-into':'to be into something'};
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

// Writing tasks
const TASKS=[
'Write an email to your manager asking for two days off. Say why, and who will cover your work.',
'A project will be a week late. Write a message to the client explaining why and what happens next.',
'Describe what you did last week and what you plan to do next week.',
'Should people work from home, in the office, or both? Give your view and two reasons.',
'Write to a new colleague about how your team works.',
'Tell the story of a time something went wrong and how you fixed it.',
'You bought something that doesn’t work. Write to the shop and say what you want them to do.',
'Recommend a place in your city to a visitor. Explain why they shouldn’t miss it.',
'Explain a tool you use every day to someone who has never seen it.',
'Write a message thanking a teammate for their help. Say what difference it made.',
'Is it better to be a specialist or a generalist? Argue for one side.',
'Describe a skill you want to learn and how you’ll go about it.',
'Politely turn down a meeting and suggest another way to deal with the topic.',
'What did you disagree about recently? Explain both sides fairly.',
'Write a short review of a book, film or series you finished.',
'Suggest one change that would make your workplace better. Say what it would cost.',
'Invite your team to an event. Include what, when, where and why they should come.',
'Describe your morning to someone who lives in another country.',
'Explain a decision you made and whether you’d make it again.',
'Sum up a meeting for someone who missed it: what was decided, and who does what.'];
