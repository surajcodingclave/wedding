// Demo business details. Set phone in international digits and supply public profiles.
const hall={
 name:"Gulmohar",location:"Jaipur, Rajasthan",address:"C-Scheme, Jaipur, Rajasthan 302001",hours:"Daily · 10 am – 7 pm",
 phone:"",email:"events@example.com",social:{},years:12,parking:120,
 spaces:[
 ["Grand Wedding Hall",1616113,650,"An expansive room for the pheras, with a clear aisle and space for a full mandap.","Climate control · Bridal suite · Stage lighting","Plan a central mandap with seating on three sides or face the stage for a traditional procession."],
 ["Luxury Banquet Hall",265947,300,"A light-filled salon for an intimate reception or a formal dinner.","AV system · Round tables · Private foyer","Keep the foyer for welcome drinks while the dining room is prepared for speeches."],
 ["Open Lawn",2788488,500,"A garden setting for a sunlit haldi or an evening under strings of lights.","Outdoor power · Canopies · Lawn seating","Ask about an indoor alternative before choosing an outdoor date during monsoon season."],
 ["Royal Dining Area",1395966,240,"Long tables and live counters bring everyone together over dinner.","Buffet lanes · Live stations · Table service","Split larger groups into sittings and reserve separate counters for special diets."],
 ["Reception Stage",169198,200,"A floral focal point for vows, portraits and family greetings.","Backdrop · Spotlights · Photo area","Capacity refers to the audience area. We can leave a side aisle for family photographs."],
 ["Premium Decoration Area",2788492,100,"A flexible corner for a flower bar, engagement brunch or themed photo set.","Floral styling · Props · Lounge seating","Bring your colour palette to the walkthrough to coordinate flowers, linen and stationery."]],
 services:[
 ["Wedding Decoration",1128782,"✧","Coordinated table settings and aisle styling"],
 ["Stage Decoration",169198,"♛","Mandap draping and custom backdrops"],
 ["Lighting Setup",1449793,"☼","Warm uplighting and focused stage lights"],
 ["Catering",262978,"♨","Buffet service and live counters"],
 ["Multi-Cuisine Dining",958545,"♧","Regional Indian menus and global dishes"],
 ["DJ and Sound System",3171798,"♫","Dance floor sound and wireless microphones"],
 ["Photography",1449791,"◎","Candid coverage and family portraits"],
 ["Parking",3872615,"Ⓟ","Arrival coordination and valet assistance"],
 ["Air Conditioning",262047,"❄","Climate-controlled indoor spaces"],
 ["Guest Management",3171815,"♙","Welcome desks and seating assistance"],
 ["Event Planning",1395964,"◷","Timelines and supplier coordination"],
 ["Flower Decoration",2959192,"❀","Seasonal garlands and centrepieces"]],
 events:[
 ["Wedding Ceremony",5759215,"From the baraat welcome to the last phera, plan the ceremony around your traditions."],
 ["Reception",3171837,"Welcome guests with drinks, family toasts and a seated dinner."],
 ["Engagement",3585799,"Gather your closest friends for rings, portraits and high tea."],
 ["Birthday Parties",949586,"Choose a party theme, cake table and a menu for all ages."],
 ["Anniversary",2253846,"Share a private dinner with family and revisit favourite memories."],
 ["Corporate Events",265920,"Arrange presentations, networking breaks and a closing banquet."]],
 packages:[
 ["Basic Wedding Package",150000,150,"Hall hire and seating","Seasonal garlands","Vegetarian buffet",0],
 ["Premium Wedding Package",325000,300,"Hall, DJ and guest desk","Floral stage and aisle","Two live stations and buffet",0],
 ["Royal Wedding Package",650000,600,"Grand hall, valet and planner","Bespoke mandap and lighting","Multi-cuisine dinner and dessert bar",0],
 ["Reception Package",240000,250,"Stage, sound and photography","Illuminated backdrop","Canapés and dinner",1],
 ["Corporate Event Package",90000,120,"Projector, microphones and seating","Branded welcome desk","Lunch and two tea breaks",5]],
 quotes:[["The team moved our mehendi indoors before the rain started. Even the flower swing made it inside.","Riya & Dev · Wedding"],["Our grandparents could see the stage from dinner. That small detail meant everything to us.","Neha & Arjun · Reception"],["We finished the morning presentations and walked straight into a beautifully laid out lunch.","Isha · Company retreat"]],
 nearby:"Explore the cafés of C-Scheme or visit the old city and Hawa Mahal. For overnight stays, compare hotels around MI Road."
}
// One entry per space. Event numbers correspond to hall.events, beginning at zero.
hall.events.push(["Haldi","new9","A sunny ceremony with turmeric, marigolds and a relaxed brunch."],["Mehendi","new11","Henna artists, colourful seating and an afternoon of music."])
hall.discovery=[
 ["Marriage Hall","Indoor",210000,[0,1,2,4,5]],
 ["Banquet Hall","Indoor",120000,[0,1,2,3,4,5,7]],
 ["Wedding Lawn","Outdoor",145000,[0,1,2,3,4,6,7]],
 ["Open Garden","Outdoor",80000,[0,1,2,3,4,5,6]],
 ["Reception Hall","Indoor",95000,[1,2,4]],
 ["Party Hall","Indoor",45000,[2,3,4,6,7]]
]
hall.calendar=[
 ["Wedding tasting evening","2027-02-14T17:00",44,"Meet the catering team and explore a seasonal sample menu."],
 ["Garden décor open day","2027-04-18T11:00",24,"Walk through a floral aisle and compare outdoor seating plans."],
 ["Sangeet lighting preview","2027-09-05T18:30",33,"Explore colourful stage lighting and sound arrangements."]
]
