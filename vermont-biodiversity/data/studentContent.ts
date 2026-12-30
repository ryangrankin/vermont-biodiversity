/*
====================================================
          LEGO CLUB BIODIVERSITY APP
              STUDENT CONTENT
====================================================

WELCOME, LEGO CLUB!

This is YOUR app!

Your job is to decide what information appears
in the app. The developer will make it work.

Look for the sections labeled:

       STUDENTS: FILL IN HERE

You only need to write inside the quotation marks.

====================================================
*/


// ==================================================
// SECTION 1: APP NAME AND WELCOME PAGE
// ==================================================

export const appInfo = {

  // STUDENTS: What is your app's name?
  name: "VTBiodiversity",

  // STUDENTS: Write a short slogan for your app.
  tagline: "Every Vermonter can help!",

  // STUDENTS: Write a welcome message explaining
  // what your app does and why it matters.
  welcome: "Sign in to explore Vermont wildlife, complete your biodiversity survey and get your personalized recommendations for helping to protect Vermont's natural environment",

};


export const HOBBIES = {
  exploring: "Exploring nature (hiking, walking, skiing, snowshoeing)",
  gardening: "Gardening",
  outdoorCare: "Caring for my indoor or outdoor space (lawn, fields, woods, home, barn and streams)",
  birdwatching: "Bird watching and feeding birds",
  volunteering: "Volunteering",
} as const;



 // ============================================================
 // DASHBOARD CONTENT
 // ============================================================
 // STUDENTS: Edit the text inside the quotation marks.
 // Your changes will appear on the Biodiversity Dashboard.
 // Do not delete the quotation marks or commas.
 // ============================================================

export const dashboardContent = {
  // Welcome message below "Your Biodiversity Dashboard"
  welcome: "Every Vermonter can help!",

  // Description inside the Animals card
  animalsDescription: "",

  // Description inside the Plants & Fungi card
  plantsDescription: "",

  // Description inside the Wildlife Cam card
  wildlifeDescription: "",
};


// ==================================================
// SECTION 2: SURVEY QUESTIONS
// ==================================================

/*
STUDENTS:

These questions are based on your original idea!

You can change the wording of each question.

For questions with answer options, write your
answers inside the quotation marks.

You can also suggest additional questions.
*/

// ==========================================
// SURVEY INTRODUCTION
// ==========================================

// STUDENTS: Write a short introduction explaining
// why users should complete this survey.

export const surveyContent = {
  introduction: "Answer these questions so we can find the right recomandations for you! This application is still being developed by the Lego club. We plan to add more animals, plants and recommendations.",
};



export const surveyQuestions = [
  {
    id: "interests",
    question: "What hobbies do you have?",
    options: [
      HOBBIES.exploring,
      HOBBIES.gardening,
      HOBBIES.outdoorCare,
      HOBBIES.birdwatching,
      HOBBIES.volunteering,
    ],
  },
];



// ==================================================
// SECTION 3: BIODIVERSITY RECOMMENDATIONS
// ==================================================

/*
STUDENTS:

This is one of the most important parts of your app!

Each recommendation tells someone how they
can help protect Vermont's biodiversity.

For each recommendation, decide:

1. What should someone do?
2. Why does it help?
3. Who should receive this tip?
4. What time of year is it relevant?
5. Where did you find the information?

You can copy and paste the recommendation
template to add more tips!
*/

export const recommendations = [

  // RECOMMENDATION 1
  {
    id: 1,

    // STUDENTS: Give your recommendation a title.
    title: "What to do if you find a bat",

    // STUDENTS: Explain what the user should do.
    description: "If you find a bat, don’t put it outside in the winter because it will freeze to death. Instead, contact the Vermont Bat Center. When bats are hibernating, they breathe slowly and their heart rate drops to one or two beats per minute. If you find one while it is asleep, it seems dead and takes 20 minutes to wake up. ",

    // STUDENTS: Explain why this helps biodiversity.
    whyItMatters: "So you don't kill bats unknowingly.",

    // STUDENTS: Which survey interests match this tip?
    // Use the same words as the survey answer choices.
    interests: [
      "outdoorCare",
      "interest2",
      "interest3",
    ],

    // STUDENTS: Does the user need a lawn?
    // Change to true if yes.
    requiresLawn: false,

    // STUDENTS: Does the user need a garden?
    // Change to true if yes.
    requiresGarden: false,

    // STUDENTS: Which months should this tip appear?
    // January = 1, February = 2 ... December = 12
    months: [1, 11, 12] as number[],

    // STUDENTS: Where did you find this information?
    source: "https://www.vermontbatcenter.org/",

    // STUDENTS: Where did you find this information?
    source: "https://vtdigger.org/2026/10/20/vermont-experts-say-bats-need-our-help-how-do-we-get-over-our-fear-of-them/",

  // STUDENTS: Link this recommendation to an animal or plant.

  learnMore: {
    type: "animal",
    id: "little-brown-bat",
    label: "Learn more about Little Brown Bats",
  },

  },

  // RECOMMENDATION 2
  {
    id: 2,

    // STUDENTS: Give your recommendation a title.
    title: "When to say NO to bats",

    // STUDENTS: Explain what the user should do.
    description: "In the fall and spring when they don’t have vulnerable young, block holes in attics and other spaces so they don’t roost in your home",

    // STUDENTS: Explain why this helps biodiversity.
    whyItMatters: "Helps homeowners stop bats from living in their home in a way that keeps the bats alive.",

    // STUDENTS: Which survey interests match this tip?
    // Use the same words as the survey answer choices.
    interests: [
      "outdoorCare",
      "interest2",
      "interest3",
    ],

    // STUDENTS: Does the user need a lawn?
    // Change to true if yes.
    requiresLawn: false,

    // STUDENTS: Does the user need a garden?
    // Change to true if yes.
    requiresGarden: false,

    // STUDENTS: Which months should this tip appear?
    // January = 1, February = 2 ... December = 12
    months: [4, 9,] as number[],

    // STUDENTS: Where did you find this information?
    source: "https://www.vtfishandwildlife.com/learn-more/vermont-critters/mammals/little-brown-bat https://vtdigger.org/2026/10/20/vermont-experts-say-bats-need-our-help-how-do-we-get-over-our-fear-of-them/https://www.sevendaysvt.com/arts-culture/work-barry-and-maureen-genzlinger-rescue-bats-10444077/",
  
    // STUDENTS: Link this recommendation to an animal or plant.

  learnMore: {
    type: "animal",
    id: "little-brown-bat",
    label: "Learn more about Little Brown Bats",
  },
  
  },

  // RECOMMENDATION 3
  {
    id: 3,

    // STUDENTS: Give your recommendation a title.
    title: "Donate!",

    // STUDENTS: Explain what the user should do.
    description: "Check the box on your Vermont income tax return that adds a contribution to the Vermont Fish and Wildlife Department nongame wildlife fund which supports animal conservation in Vermont.",

    // STUDENTS: Explain why this helps biodiversity.
    whyItMatters: "It helps Vermont Fish and Wildlife get tools and people to help biodiversity.",

    // STUDENTS: Which survey interests match this tip?
    // Use the same words as the survey answer choices.
    interests: [
      "outdoorCare",
      "exploring",
      "volunteering",
      "birdwatching",
      "gardening",
              
    ],

    // STUDENTS: Does the user need a lawn?
    // Change to true if yes.
    requiresLawn: false,

    // STUDENTS: Does the user need a garden?
    // Change to true if yes.
    requiresGarden: false,

    // STUDENTS: Which months should this tip appear?
    // January = 1, February = 2 ... December = 12
    months: [1, 2, 3, 4,] as number[],

    // STUDENTS: Where did you find this information?
    source: "replace this text with your source url",
  // STUDENTS: Link this recommendation to an animal or plant.

  learnMore: {
    type: "animal",
    id: "amphibians",
    label: "Learn more about ...",
  },
  
  },

  // RECOMMENDATION 4
  {
    id: 4,

    // STUDENTS: Give your recommendation a title.
    title: "Keep your eyes open for amphibians and report what you see!",

    // STUDENTS: Explain what the user should do.
    description: "Amphibians migrate when it is above 40 degrees, dark and raining and between March and May. Help conservationists by reporting sightings to iNaturalist Vermont.",

    // STUDENTS: Explain why this helps biodiversity.
    whyItMatters: "This helps experts understand the species and their range.",

    // STUDENTS: Which survey interests match this tip?
    // Use the same words as the survey answer choices.
    interests: [
      "exploring",
      "interest2",
      "interest3",
    ],

    // STUDENTS: Does the user need a lawn?
    // Change to true if yes.
    requiresLawn: false,

    // STUDENTS: Does the user need a garden?
    // Change to true if yes.
    requiresGarden: false,

    // STUDENTS: Which months should this tip appear?
    // January = 1, February = 2 ... December = 12
    months: [3, 4, 5, 10,] as number[],

    // STUDENTS: Where did you find this information?
    source: "replace this text with your source url",
  // STUDENTS: Link this recommendation to an animal or plant.

  learnMore: {
    type: "animal",
    id: "spotted salamander",
    label: "Learn more about Spotted Salamanders",
  },
  },

  // RECOMMENDATION 5
  {
    id: 5,

    // STUDENTS: Give your recommendation a title.
    title: "Are you ready for a Big Night out? Go meet the amphibians and save some lives. ",

    // STUDENTS: Explain what the user should do.
    description: "Amphibians migrate when it is above 40 degrees, dark and raining and between March and May. Become a volunteer amphibian crossing reporter and help anphibians cross the road.",

    // STUDENTS: Explain why this helps biodiversity.
    whyItMatters: "This helps amphibians cross roads safely when they migrate.",

    // STUDENTS: Which survey interests match this tip?
    // Use the same words as the survey answer choices.
    interests: [
      "volunteering",
      "interest2",
      "interest3",
    ],

    // STUDENTS: Does the user need a lawn?
    // Change to true if yes.
    requiresLawn: false,

    // STUDENTS: Does the user need a garden?
    // Change to true if yes.
    requiresGarden: false,

    // STUDENTS: Which months should this tip appear?
    // January = 1, February = 2 ... December = 12
    months: [3, 4, 5,] as number[],

    // STUDENTS: Where did you find this information?
    source: "replace this text with your source url",
  
    // STUDENTS: Link this recommendation to an animal or plant.

  learnMore: {
    type: "animal",
    id: "spotted salamander",
    label: "Learn more about Spotted Salamanders",
  },
  },

  // RECOMMENDATION 6
  {
    id: 6,

    // STUDENTS: Give your recommendation a title.
    title: "Attract American goldfinches to your yard ",

    // STUDENTS: Explain what the user should do.
    description: "It is easy to attract American goldfinches to your bird feeder with the right seeds: thistle, sunflower or nyjer. Put the seeds in an upright tube feeder that allows them to feed upright and upside down like they are used to when feeding from a plant. ",

    // STUDENTS: Explain why this helps biodiversity.
    whyItMatters: "This helps the American goldfinch get food for winter and gives you glimpses of the state bird for multiple states!",

    // STUDENTS: Which survey interests match this tip?
    // Use the same words as the survey answer choices.
    interests: [
      "birdwatching",
      "interest2",
      "interest3",
    ],

    // STUDENTS: Does the user need a lawn?
    // Change to true if yes.
    requiresLawn: false,

    // STUDENTS: Does the user need a garden?
    // Change to true if yes.
    requiresGarden: false,

    // STUDENTS: Which months should this tip appear?
    // January = 1, February = 2 ... December = 12
    months: [7, 8, 12,] as number[],

    // STUDENTS: Where did you find this information?
    source: "replace this text with your source url",
  
    // STUDENTS: Link this recommendation to an animal or plant.

  learnMore: {
    type: "animal",
    id: "american-goldfinch",
    label: "Learn more about American Goldfinches",
  },
  },

  // RECOMMENDATION 7
  {
    id: 7,

    // STUDENTS: Give your recommendation a title.
    title: "What to plant to help American goldfinches ",

    // STUDENTS: Explain what the user should do.
    description: "You can plant native thistle and/or milkweed in your yard. They will eat the seeds of these plants in July and August. Also, they also use these plants to make their nests along with other materials. ",

    // STUDENTS: Explain why this helps biodiversity.
    whyItMatters: "This helps the American goldfinch get food and materials to build nests!",

    // STUDENTS: Which survey interests match this tip?
    // Use the same words as the survey answer choices.
    interests: [
      "gardening",
      "outdoorCare",
      "interest3",
    ],

    // STUDENTS: Does the user need a lawn?
    // Change to true if yes.
    requiresLawn: false,

    // STUDENTS: Does the user need a garden?
    // Change to true if yes.
    requiresGarden: true,

    // STUDENTS: Which months should this tip appear?
    // January = 1, February = 2 ... December = 12
    months: [9, 10,] as number[],

    // STUDENTS: Where did you find this information?
    source: "replace this text with your source url",
  
    // STUDENTS: Link this recommendation to an animal or plant.

  
learnMoreLinks: [
  {
    type: "animal",
    id: "american-goldfinch",
    label: "Learn more about American Goldfinches",
  },
  {
    type: "plant",
    id: "milkweed",
    label: "Learn more about Milkweed",
  },
],
},


  // ============================================================
  // RECOMMENDATIONS 8–17
  // ============================================================
  // STUDENTS:
  // 1. Write a title and description.
  // 2. Explain why the activity helps biodiversity.
  // 3. Add the months when the activity is relevant.
  // 4. Add your sources and optional Learn More links.
  //
  // Leave unused recommendations blank.
  // Blank recommendations will not appear on the dashboard.
  // Do not change the ID numbers.
  // ============================================================

  // RECOMMENDATION 8
  {
    id: 8,
    title: "Coexist",
    description: "Is a beaver building a dam on your land that you don’t want? Instead of breaking it apart, ask the Vermont Fish and Wildlife Department for help. They have several solutions to choose from including building a beaver baffle which allows the beaver to keep their dam and while controlling the amount of water the dam holds.",
    whyItMatters: "Leaving dams lets beavers continue to make habitats for other animals and plants.",
    interests: [
      "interest1",
      "outdoorCare",
      "interest3",
    ],
    requiresLawn: false,
    requiresGarden: false,
    months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12,] as number[],
    source: "",
    sources: [
      { name: "", url: "" },
    ],
    learnMoreLinks: [
      {
    type: "animal",
    id: "american-beaver",
    label: "Learn more about Beavers",
    },
    ],
  },

  // RECOMMENDATION 9
  {
    id: 9,
    title: "Report sightings of the eastern ribbonsnake",
    description: "Eastern ribbonsnake are rare in Vermont and experts are concerned about their population numbers. If you see one, take a picture of it and report it to the Vermont Herp Atlas.",
    whyItMatters: "This helps experts know how many eastern ribbonsnakes are left in Vermont.",
    interests: [
      "exploring",
      "interest2",
      "interest3",
    ],
    requiresLawn: false,
    requiresGarden: false,
    months: [6, 7, 8, 9,] as number[],
    source: "",
    sources: [
      { name: "", url: "" },
    ],
    learnMoreLinks: [
      {
    type: "animal",
    id: "eastern ribbonsnake",
    label: "Learn more about the Eastern Ribbonsnake",
    },
    ],
  },

  // RECOMMENDATION 10
  {
    id: 10,
    title: "Let it grow",
    description: "Let goldenrod grow in your fields, meadows and long roads. You can purchase native goldenrod plants at native plant nurseries. ",
    whyItMatters: "",
    interests: [
      "interest1",
      "outdoorCare",
      "interest3",
    ],
    requiresLawn: true,
    requiresGarden: false,
    months: [5, 6, 7, 8, 9,] as number[],
    source: "",
    sources: [
      { name: "", url: "" },
    ],
    learnMoreLinks: [     
    {
    type: "plant",
    id: "goldenrod",
    label: "Learn more about Goldenrod",
    },
    ],
  },

  // RECOMMENDATION 11
  {
    id: 11,
    title: "Low mow for milkweed",
    description: "Only mow the amount of lawn you really need. Mow the rest once or twice a year and plant milkweed where you aren’t mowing frequently. Choose seeds from in or close to Vermont to protect native genetics and plant them in the fall. ",
    whyItMatters: "",
    interests: [
      "interest1",
      "outdoorCare",
      "interest3",
    ],
    requiresLawn: true,
    requiresGarden: false,
    months: [5, 6, 7, 8, 9,] as number[],
    source: "",
    sources: [
      { name: "", url: "" },
    ],
    learnMoreLinks: [
    {
    type: "plant",
    id: "milkweed",
    label: "Learn more about Milkweed",
    },
    ],
  },

  // RECOMMENDATION 12
  {
    id: 12,
    title: "The do-nothing approach to milkweed ",
    description: "If you find milkweed in your garden, leave it there.",
    whyItMatters: "It is helping the insects and birds.",
    interests: [
      "interest1",
      "gardening",
      "interest3",
    ],
    requiresLawn: false,
    requiresGarden: true,
    months: [6, 7, 8,] as number[],
    source: "",
    sources: [
      { name: "", url: "" },
    ],
    learnMoreLinks: [
    {
    type: "plant",
    id: "milkweed",
    label: "Learn more about Milkweed",
    },
    ],
  },

  // RECOMMENDATION 13
  {
    id: 13,
    title: "Feed the birds, not the bears",
    description: "Only put your bird feeder out in December and bring it in by April first. This is when the bears are sleeping and won’t be tempted by bird seed. Bears really like bird seed because it has a lot of calories that they need.",
    whyItMatters: "If bears get used to eating your bird seed, they will get more comfortable with being near your house and eventually might even try to get food from inside your house.  If the bear loses their shyness, they may need to be killed.",
    interests: [
      "birdwatching",
      "outdoorCare",
      "interest3",
    ],
    requiresLawn: false,
    requiresGarden: false,
    months: [1, 2, 3, 4, 10, 11, 12,] as number[],
    source: "",
    sources: [
      { name: "", url: "" },
    ],
    learnMoreLinks: [
    {
    type: "animal",
    id: "black bear",
    label: "Learn more about Black Bears",
    },
    ],
  },

  // RECOMMENDATION 14
  {
    id: 14,
    title: "Plant it!",
    description: "Restore the chestnut in Vermont by planting a tree. Contact the American Chestnut Foundation to learn how to get a tree to plant.",
    whyItMatters: "This helps increase the number of chestnut trees left in Vermont. You may get lucky and help the tree develop resistance to the blight.",
    interests: [
      "gardening",
      "outdoorCare",
      "interest3",
    ],
    requiresLawn: false,
    requiresGarden: false,
    months: [3, 4,] as number[],
    source: "",
    sources: [
      { name: "", url: "" },
    ],
    learnMoreLinks: [
    {
    type: "plant",
    id: "american-chestnut",
    label: "Learn more about American Chestnuts",
    }, 
    ],
  },

  // RECOMMENDATION 15
  {
    id: 15,
    title: "Report it!",
    description: "If you have a chestnut tree on your land, send a sample of it to the American Chestnut Foundation. They will use it to understand where the remaining trees are in Vermont, and your tree might help them by providing seeds.",
    whyItMatters: "This helps experts understand where the remaining trees are in Vermont. Your tree might be the right tree to help the experts grow more chestnut trees and find a strain that is resistant to the blight.",
    interests: [
      "interest1",
      "outdoorCare",
      "interest3",
    ],
    requiresLawn: false,
    requiresGarden: false,
    months: [3, 4, 5, 6, 7, 8, 9, 10,] as number[],
    source: "",
    sources: [
      { name: "", url: "" },
    ],
    learnMoreLinks: [
    {
    type: "plant",
    id: "american-chestnut",
    label: "Learn more about American Chestnuts",
    }, 
    ],
  },

  // RECOMMENDATION 16
  {
    id: 16,
    title: "Bee more wild!",
    description: "Leave part of your lawn un-mowed. Leave weedy patches around. Wait to brush hog fields until October.",
    whyItMatters: "These wild areas provide food and homes for bees and other beneficial insects.",
    interests: [
      "interest1",
      "outdoorCare",
      "interest3",
    ],
    requiresLawn: false,
    requiresGarden: false,
    months: [5, 6, 7, 8, 9, 10,] as number[],
    source: "",
    sources: [
      { name: "", url: "" },
    ],
    learnMoreLinks: [
    {
    type: "animal",
    id: "bumblebee",
    label: "Learn more about Bumblebees",
    }, 
    ],
  },

  // RECOMMENDATION 17
  {
    id: 17,
    title: "Say no to chemicals",
    description: "Don’t use pesticides and definitely don’t use neonicotinoids.",
    whyItMatters: "When you use these, you kill bees. The bee populations are declining in Vermont and the world and experts are worried they might disappear.",
    interests: [
      "interest1",
      "outdoorCare",
      "interest3",
    ],
    requiresLawn: false,
    requiresGarden: false,
    months: [5, 6, 7, 8, 9,] as number[],
    source: "",
    sources: [
      { name: "", url: "" },
    ],
    learnMoreLinks: [
    {
    type: "animal",
    id: "bumblebee",
    label: "Learn more about Bumblebees",
    }, 
    ],
  },

  // RECOMMENDATION 18
  {
    id: 18,
    title: "Let it bee",
    description: "In the fall, leave leaves for bees to overwinter in. Only rake them up in late April when the daytime temp is above 50 degrees for several days to allow the bees to come out safely. ",
    whyItMatters: "If you disturb bees while they are overwintering, you may kill them.",
    interests: [
      "interest1",
      "outdoorCare",
      "interest3",
    ],
    requiresLawn: false,
    requiresGarden: false,
    months: [3, 4,] as number[],
    source: "",
    sources: [
      { name: "", url: "" },
    ],
    learnMoreLinks: [
    {
    type: "animal",
    id: "bumblebee",
    label: "Learn more about Bumblebees",
    }, 
    ],
  },

  // RECOMMENDATION 19
  {
    id: 19,
    title: "Plant it!",
    description: "Plant heart-leaved aster in the spring or fall in a shady spot and it will feed pollinators in the fall.",
    whyItMatters: "Pollinators need an abundant fall food source, and this native plant provides it.",
    interests: [
      "gardening",
      "outdoorCare",
      "interest3",
    ],
    requiresLawn: false,
    requiresGarden: false,
    months: [4, 5, 10,] as number[],
    source: "",
    sources: [
      { name: "", url: "" },
    ],
    learnMoreLinks: [
    {
    type: "plant",
    id: "heart-leaved-aster",
    label: "Learn more about Heart-Leaved Asters",
    }, 
    ],
  },

  // RECOMMENDATION 20
  {
    id: 20,
    title: "Pass the word",
    description: "It is illegal to catch sturgeon. If a fisherman accidentally catches one, they should keep it in the water and carefully try to remove the hook. If they can’t, they should cut the line and leave it in. They should also report catching it to Vermont Fish and Wildlife Department so they know where these fish are.",
    whyItMatters: "Because there are few lake sturgeons left in Lake Champlain, protecting them is important.",
    interests: [
      "exploring",
      "outdoorCare",
      "interest3",
    ],
    requiresLawn: false,
    requiresGarden: false,
    months: [5, 6, 7, 8, 9,] as number[],
    source: "",
    sources: [
      { name: "", url: "" },
    ],
    learnMoreLinks: [
    {
    type: "animal",
    id: "sturgeon",
    label: "Learn more about Sturgeons",
    }, 
    ],
  },

];


// ============================================================
// ANIMAL CATEGORIES
// ============================================================
//
// STUDENTS: This section is for your Animals page!
//
// HOW TO FILL THIS OUT:
// 1. Find the words "REPLACE THIS TEXT".
// 2. Replace them with your own writing.
// 3. Keep your answers inside the quotation marks.
// 4. Keep the commas at the end of each line.
//
// ============================================================


export const animalCategories = [
  {
    title: "Mammals",
    description: "",
    conservationTip: "",
  },
  {
    title: "Fish",
    description: "",
    conservationTip: "",
  },
  {
    title: "Reptiles",
    description: "",
    conservationTip: "",
  },
  {
    title: "Amphibians",
    description: "",
    conservationTip: "",
  },
  {
    title: "Birds",
    description: "",
    conservationTip: "",
  },
  {
    title: "Insects",
    description: "",
    conservationTip: "",
  },
];


// ============================================================
// INDIVIDUAL ANIMALS
// ============================================================
//
// STUDENTS: Add animals you want to feature.
//
// Choose one of these category IDs:
// - mammals
// - fish
// - reptiles
// - amphibians
// - birds
// - insects
//
// ============================================================

export const individualAnimals = [
  
  // ==========================================================
  // BEAVER
  // ==========================================================

  {
    id: "american-beaver",
    category: "mammals",
    name: "Beaver",
    description: "Beavers live in Vermont streams, marches, small lakes and ponds. They eat only plants including aquatic plants and bark of several types of trees. They build dams and their lodge by gathering sticks. They have a cool tail that is big and flat, brown fur and big front teeth. They are busiest cutting down trees in the fall to prepare their home and stash of tree branches for food for the winter. ",
    importance: "Beavers are important keystone species because their dams make habitats for moose, otter, mink, waterfowl, songbirds, amphibians, insects and fish.",
    conservationTip: "",
    
  // STUDENTS: Add the names and website links for your sources.
  // "name" is what visitors click on.
  // "url" is the website they will visit.
  // Leave blank until you have researched your sources.

  source: "",

  sources: [
    {
      name: "Beaver Fish and Wildlife",
      url: "https://www.vtfishandwildlife.com/learn-more/vermont-critters/mammals/beaver",
    },
    {
      name: "Managing Human Beaver Conflicts",
      url: "https://www.vtfishandwildlife.com/beavers",
    },
  ],

    image: "https://live.staticflickr.com/3760/11436039824_148f572570_b.jpg",
  },

  // ==========================================================
  // BLACK BEAR
  // ==========================================================

  {
    id: "black bear",
    category: "mammals",
    name: "Black Bear",
    description: "Black bears are the only bears in Vermont. They climb trees for food and to escape danger. They sleep in their den in the winter, but it is not true hibernation as many believe because they can be quickly woken and their body temperature stays close to normal. They are shy and like to be away from people but are attracted by bird seed and trash cans.",
    importance: "Black bears are a keystone species that are important for biodiversity and ecosystem health. For example, they support biodiversity by spreading many seeds over large distances.",
    conservationTip: "",
    
  // STUDENTS: Add the names and website links for your sources.
  // "name" is what visitors click on.
  // "url" is the website they will visit.
  // Leave blank until you have researched your sources.

  source: "",

  sources: [
    {
      name: "Vermont Fish & Wildlife Black Bear",
      url: "https://www.vtfishandwildlife.com/learn-more/vermont-critters/mammals/black-bear",
    },
    {
      name: "Why Are Black Bears A Keystone Species",
      url: "https://iere.org/why-are-black-bears-keystone-species/#google_vignette",
    },
  ],

    image: "https://live.staticflickr.com/5266/5662243565_a599d4bc1e_b.jpg",
  },

  {
    id: "little-brown-bat",
    category: "mammals",
    name: "Little Brown Bat",
    description: "Bats are the only mammals that fly. They live in buildings, in tree hollows and under peeling bark. They can eat up to half their weight in insects each night during the summer. This bat’s population in Vermont has been reduced by 90% by the white-nosed-syndrome, a fungal infection and is listed by Vermont as endangered.",
    importance: "They eat insects that harm crops and carry diseases. Farmers can use less pest control if they have bats helping. They reduce the number of insects bothering you when you are outside like mosquitoes.",
    conservationTip: "",

  // STUDENTS: Add clickable research sources here.
  // "name" is what visitors see.
  // "url" is where the link takes them.

  source: "",

  sources: [
    {
      name: "Vermont Fish & Wildlife Department",
      url: "https://www.vtfishandwildlife.com/learn-more/vermont-critters/mammals/little-brown-bat",
    },
    {
      name: "VTDigger",
      url: "https://vtdigger.org/2026/10/20/vermont-experts-say-bats-need-our-help-how-do-we-get-over-our-fear-of-them/",
    },
    {
      name: "Seven Days",
      url: "https://www.sevendaysvt.com/arts-culture/work-barry-and-maureen-genzlinger-rescue-bats-10444077/",
    },
  ],

    image: "https://live.staticflickr.com/5150/5600306085_1ab63ab84c_b.jpg",
  },      
          
  {
    id: "fisher",
    category: "mammals",
    name: "Fisher Cat",
    description: "The fisher cat is small, fluffy, black and weasel like.  They are vicious and carnivores.  It is part of the weasel family and not a cat. Early European settlers called it a wejack. It lives in the forest and makes dens in tree cavities. They have kits in March that are blind and almost furless. They can live as long as 10 years.",
    importance: "",
    conservationTip: "",
    
  // STUDENTS: Add the names and website links for your sources.
  // "name" is what visitors click on.
  // "url" is the website they will visit.
  // Leave blank until you have researched your sources.

  source: "",

  sources: [
    {
      name: "Vermont Fish & Wildlife Fisher Cat",
      url: "https://www.vtfishandwildlife.com/learn-more/vermont-critters/mammals/fisher",
    },
    {
      name: "",
      url: "",
    },
  ],

    image: "https://live.staticflickr.com/7168/6601249327_bc2cabe779_b.jpg",
  },
  {
    id: "sturgeon",
    category: "fish",
    name: "Sturgeon",
    description: "The lake sturgeon is Vermont’s largest fish. The largest one caught in North America was 7 feet long, 300 pounds and was 154 years old. In Vermont, they are found in Lake Champlain and the lower sections of some rivers that feed into Lake Champlain. These fish are listed as endangered by Vermont.",
    importance: "Lake sturgeon are very old fish. They have been found in fossils that are 60 million years old.",
    conservationTip: "",
    
  // STUDENTS: Add the names and website links for your sources.
  // "name" is what visitors click on.
  // "url" is the website they will visit.
  // Leave blank until you have researched your sources.

  source: "",

  sources: [
    {
      name: "Anglers reminded that lake sturgeon are protected",
      url: "https://lakechamplainlife.com/lake-sturgeon-are-protected/",
    },
    {
      name: "A Dinosaur Among Us-The Lake Sturgeon",
      url: "https://lakechamplainlife.com/a-dinosaur-among-us-the-lake-sturgeon/",
    },
  ],

    image: "",
  },
          
  {
    id: "eastern ribbonsnake",
    category: "reptiles",
    name: "Eastern Ribbonsnake",
    description: "Eastern Ribbonsnakes can be found near wetlands in undeveloped areas and they like sunny sites for basking in. They eat frogs and salamanders and their eggs, and small fish. They look a lot like the Common Gartersnake but can be identified by their head markings: vertical white bar just in front of the eye and black line behind it, and a dark reddish brown head.",
    importance: "There are few of these snakes left in Vermont.",
    conservationTip: "",
    
  // STUDENTS: Add the names and website links for your sources.
  // "name" is what visitors click on.
  // "url" is the website they will visit.
  // Leave blank until you have researched your sources.

  source: "",

  sources: [
    {
      name: "Fish & Wildlife Eatern Ribbonsnake",
      url: "https://www.vtfishandwildlife.com/learn-more/vermont-critters/reptiles/eastern-ribbonsnake",
    },
  ],

    image: "https://live.staticflickr.com/815/27658955848_b3311814d3_b.jpg",
  },
  {
    id: "spotted salamander",
    category: "amphibians",
    name: "Spotted Salamander",
    description: "These salamanders live underground and only come out in the spring. Amphibians breath through their skin.",
    importance: "They are good indicators of a healthy vernal pool. A vernal pool is a shallow, seasonal wetland that dries completely each year. They are created by rainfall or snow melt. Amphibians breed in them because there are no fish predators.",
    conservationTip: "",
    
  // STUDENTS: Add the names and website links for your sources.
  // "name" is what visitors click on.
  // "url" is the website they will visit.
  // Leave blank until you have researched your sources.

  source: "",

  sources: [
    {
      name: "Spotted Salamander From VT Eco Studies",
      url: "https://vtecostudies.org/species/spotted-salamander",
    },
    {
      name: "Amphibian Crossing",
      url: "https://northbranchnaturecenter.org/science-stewardship/amphibian-conservation",
    },
  ],

    image: "/images/backgrounds/amphibians-salamander.jpg",
  },
  {
    id: "american-goldfinch",
    category: "birds",
    name: "American Goldfinch",
    description: "The American Goldfinch lives in Vermont year-round. In the spring and summer, males are bright yellow with black on their head and wings and the females are yellowish green. In the winter, they turn brown. They are almost entirely vegetarian. Their favorite seed is from thistle plants. They use grass, bark, milkweed, thistle, cattail down and spider webs to weave their nests. They nest in July and August when there are a lot of thistles seeds. One of their calls is po-ta-to-chip ",
    importance: "Similar to other songbirds, there are fewer American Goldfinches than there used to be. Because they eat several types of seeds, if you see a lot of these birds, it is a sign of a healthy and diverse plant community. ",
    conservationTip: "",
    
  // STUDENTS: Add the names and website links for your sources.
  // "name" is what visitors click on.
  // "url" is the website they will visit.
  // Leave blank until you have researched your sources.

  source: "",

  
sources: [
  {
    name: "Audubon Ten Fun Facts About the American Goldfinch",
    url: "https://www.audubon.org/magazine/10-fun-facts-about-american-goldfinch",
  },
  {
    name: "Fish & Wildlife American Goldfinch",
    url: "https://www.vtfishandwildlife.com/learn-more/vermont-critters/birds/american-goldfinch",
  },
  {
    name: "Native Field Thistle",
    url: "https://plants.sc.egov.usda.gov/DocumentLibrary/factsheet/pdf/fs_cidi.pdf",
  },
],


    image: "https://live.staticflickr.com/7406/9164872669_ce57df16c6_b.jpg",
  },
  {
    id: "bumblebee",
    category: "insects",
    name: "Bumblebee",
    description: "We think of bumblebees as furry, black and yellow with stingers, however there are over 250 types of bumblebees and there are about 17 types that have been documented recently in Vermont. They all look a little different and behave a little differently. Most bees nest in bare, loose soil and cavities. Many over winter in leaf piles and rotten logs. There populations are declining in Vermont and elsewhere due to disease, habitat lose and use of pesticides.",
    importance: "Bumblebees pollinate flowers and trees to keep them alive. Humans would not be able to live without bees.",
    conservationTip: "",
    
  // STUDENTS: Add the names and website links for your sources.
  // "name" is what visitors click on.
  // "url" is the website they will visit.
  // Leave blank until you have researched your sources.

  source: "",

  sources: [
    {
      name: "VT Digger Bumblebee",
      url: "https://vtdigger.org/2021/06/23/survey-will-create-an-atlas-of-vermonts-hundreds-of-wild-bee-species/",
    },
    {
      name: "VT Atlas of Life Bees",
      url: "https://current.stateofbees.vtatlasoflife.org/",
    },
    {
      name: "For Pollinators' Sakes, Don’t Spring into Garden Cleanup Too Soon!",
      url: "https://xerces.org/blog/dont-spring-into-garden-cleanup-too-soon",
    },
    {
      name: "Vermont Wild Bee Survey",
      url: "https://vtecostudies.org/what-we-do/projects/wild-bees",
    },
  ],

    image: "https://live.staticflickr.com/3731/9409187070_e447b76f50_b.jpg",
  },
];


// ============================================================
// SECTION 5: Native Plants for Gardens
// ============================================================
//
// STUDENTS: This section is for your Plants & Fungi page!
//
// HOW TO FILL THIS OUT:
// 1. Find the words "REPLACE THIS TEXT".
// 2. Delete those words.
// 3. Type your answer INSIDE the quotation marks.
// 4. Keep the quotation marks (" ") and commas (,).
//
// You can also send your answers to Ryan to add to the website.
//
// ============================================================

export const plantCategories = [

  // ==========================================================
  // CATEGORY 1: Native Plants for Gardens
  // ==========================================================

  {
    // STUDENTS: This is the name of your category.
    // You can change it if you want!
    title: "Native Plants for Gardens",

    // QUESTION 1:
    // What should visitors know about this category?
    // WRITE YOUR ANSWER BELOW:
    description: "These plants work well in gardens and are benefitial to wildlife",

    // QUESTION 2:
    // What can people do to help biodiversity?
    // WRITE YOUR ANSWER BELOW:
    conservationTip: "",
  },

  // ==========================================================
  // CATEGORY 2: Native Wild Plants
  // ==========================================================

  {
    // STUDENTS: You can rename this category.
    title: "Native Wild Plants",

    // QUESTION 1:
    // What should visitors know about this category?
    // WRITE YOUR ANSWER BELOW:
    description: "These plants are native to Vermont and benefitial to wildlife",

    // QUESTION 2:
    // What can people do to help biodiversity?
    // WRITE YOUR ANSWER BELOW:
    conservationTip: "",
  },

  // ==========================================================
  // CATEGORY 3:NATIVE TREES
  // ==========================================================

  {
    // STUDENTS: You can rename this category.
    title: "Native Trees",

    // QUESTION 1:
    // What should visitors know about this category?
    // WRITE YOUR ANSWER BELOW:
    description: "These trees are native to Vermont and benefitial to wildlife",

    // QUESTION 2:
    // What can people do to help biodiversity?
    // WRITE YOUR ANSWER BELOW:
    conservationTip: "",
  },

    // ==========================================================
  // CATEGORY 4: FUNGI
  // ==========================================================

  {
    // STUDENTS: You can rename this category.
    title: "Fungi",

    // QUESTION 1:
    // What should visitors know about this category?
    description: "Explore the fungi found in Vermont and learn how they support healthy ecosystems and biodiversity.",

    // QUESTION 2:
    // What can people do to help biodiversity?
    conservationTip: "",
  },

];


// ==================================================
// SECTION 6: WILDLIFE CAMERA
// ==================================================

/*
STUDENTS:

Your original idea includes wildlife
photos and videos!

Choose what you would like to show.

We can add actual images and videos later.
*/

// ============================================================
// SECTION 6: WILDLIFE CAM
// ============================================================
//
// STUDENTS: This section is for your Wildlife Cam page!
//
// HOW TO FILL THIS OUT:
// 1. Find the words "REPLACE THIS TEXT".
// 2. Replace them with your own writing.
// 3. Keep your answers inside the quotation marks.
// 4. Keep the commas at the end of each line.
//
// You can also send your answers and pictures to Ryan.
//
// ============================================================

export const wildlifeContent = [

  // ==========================================================
  // WILDLIFE ENTRY 1
  // ==========================================================

  {
    // QUESTION 1:
    // What should this wildlife photo or camera be called?
    // WRITE YOUR ANSWER BELOW:
    title: "REPLACE THIS TEXT WITH YOUR TITLE",

    // QUESTION 2:
    // What should visitors know about what they're seeing?
    // WRITE YOUR ANSWER BELOW:
    description: "REPLACE THIS TEXT WITH YOUR DESCRIPTION",

    // QUESTION 3:
    // Where did you get the information or image?
    // WRITE YOUR ANSWER BELOW:
    source: "REPLACE THIS TEXT WITH YOUR SOURCE",

    // IMAGE:
    // Ryan will add the image file after you choose it.
    // Leave this blank for now.
    image: "",
  },

  // ==========================================================
  // WILDLIFE ENTRY 2
  // ==========================================================

  {
    // QUESTION 1:
    // What should this wildlife photo or camera be called?
    // WRITE YOUR ANSWER BELOW:
    title: "REPLACE THIS TEXT WITH YOUR TITLE",

    // QUESTION 2:
    // What should visitors know about what they're seeing?
    // WRITE YOUR ANSWER BELOW:
    description: "REPLACE THIS TEXT WITH YOUR DESCRIPTION",

    // QUESTION 3:
    // Where did you get the information or image?
    // WRITE YOUR ANSWER BELOW:
    source: "REPLACE THIS TEXT WITH YOUR SOURCE",

    // IMAGE:
    // Ryan will add the image file after you choose it.
    image: "",
  },

];


/*
==========================================
INDIVIDUAL PLANTS
==========================================

STUDENT INSTRUCTIONS:

Add plants that you want to feature in
each Plants & Fungi category.

For each plant, fill in:
- Name
- Description
- Why it matters
- Conservation tip
- Research source
// VALID PLANT AND FUNGI CATEGORY IDs:
// "pollinators" = Native Plants for Gardens
// "helpful" = Native Wild Plants
// "trees" = Native Trees
// "fungi" = Fungi
//
// STUDENTS: Use these exact category IDs when adding
// a new plant or fungus so it appears on the correct page.
Ask the developer for help adding more
entries or uploading photographs.
*/

export const individualPlants = [
    // ==========================================================
  // FUNGI ENTRY 1
  // ==========================================================

  {
    // STUDENTS: Give your fungus a unique ID.
    // Use lowercase letters and hyphens instead of spaces.
    id: "fungus-1",

    // Do not change this category.
    category: "fungi",

    // QUESTION 1: What is the name of this fungus?
    name: "",

    // QUESTION 2: What should visitors know about this fungus?
    description: "",

    // QUESTION 3: Why is this fungus important to biodiversity?
    importance: "",

    // QUESTION 4: What can people do to protect this fungus?
    conservationTip: "",

    source: "",

    // Add your research sources below.
    sources: [
      {
        name: "",
        url: "",
      },
      {
        name: "",
        url: "",
      },
    ],

    // Add your photograph here.
    image: "",
  },
  
  {
    id: "goldenrod",
    category: "helpful",
    name: "Goldenrod",
    description: "Goldenrod is one of the most recognizable plants in Vermont. There are about a dozen native species in Vermont. It blooms in late summer and early fall. It was put in “liberty teas” when the colonists refused British tea after the Boston Tea Party.",
    importance: "It is considered a keystone plant because of the many insects and birds that benefit from it. It is home to many beneficial insects including bees and butterflies. It is an important food source for pollinators. Goldfinches and cardinals eat its seeds in the fall.",
    conservationTip: "",
    
  // STUDENTS: Add the names and website links for your sources.
  // "name" is what visitors click on.
  // "url" is the website they will visit.
  // Leave blank until you have researched your sources.

  source: "",

  sources: [
    {
      name: "UVM Goldenrod Artical",
      url: "https://www.rutlandherald.com/features/weekend_magazine/uvm-extension-glorious-goldenrod/article_2a7ae527-efa4-4ca1-a2c5-eedb55f8b70b.html",
    },
    {
      name: "UVM Goldenrod: A Useful Flower",
      url: "https://www.uvm.edu/extension/news/goldenrod-useful-wildflower",
    },
    {
      name: "",
      url: "",
    },
  ],

    image: "https://live.staticflickr.com/4348/36584626632_932150a62d_b.jpg",
  },
          
//==============================================================
// Milkweed
//==============================================================
          
  {
    id: "milkweed",
    category: "helpful",
    name: "Milkweed",
    description: "Milkweed is native to Vermont. It can grow in many different places from gardens to the side of the road. It is important because it provides nectar for many pollinators.",
    importance: "It is the primary food source for monarch butterflies and only food source for monarch caterpillars. If there are more milkweed plants, there will be more monarch butterflies and other pollinators around.",
    conservationTip: "",
    
  // STUDENTS: Add the names and website links for your sources.
  // "name" is what visitors click on.
  // "url" is the website they will visit.
  // Leave blank until you have researched your sources.

  source: "",

  sources: [
    {
      name: "Milweed Is Not A Weed At All",
      url: "https://www.timesargus.com/features/weekend_magazine/uvm-extension-milkweed-is-not-a-weed-at-all/article_921adb88-41c8-58ca-8550-2c7cf6ffa107.html",
    },
    {
      name: "UVM Marvelous Milk Weed",
      url: "https://www.uvm.edu/extension/news/marvelous-milkweed",
    },
    {
      name: "Milk Weed And Polinator Plants",
      url: "https://www.uvm.edu/extension/nwcrops/milkweed-and-pollinator-plants",
    },
  ],

    image: "https://upload.wikimedia.org/wikipedia/commons/c/c6/Common_milkweed-tracy.jpg",
  },
  {
    id: "american-chestnut",
    category: "trees",
    name: "American Chestnut",
    description: "A healthy American Chestnut tree provides many nuts each year that are an important food source for wildlife. There used to be 4 billion chestnut trees in the Eastern United States. The chestnut tree blight has been killing chestnut trees. Now there are not many of these trees left in Vermont.",
    importance: "The nuts from this tree are a nutritious food for wildlife. For example, squirrels, bears, turkey and deer really like the nuts and a healthy tree makes a lot each year. People like the nuts too.",
    conservationTip: "",
    
  // STUDENTS: Add the names and website links for your sources.
  // "name" is what visitors click on.
  // "url" is the website they will visit.
  // Leave blank until you have researched your sources.

  source: "",

  sources: [
    {
      name: "",
      url: "",
    },
    {
      name: "",
      url: "",
    },
    {
      name: "",
      url: "",
    },
  ],

    image: "https://live.staticflickr.com/2480/4023974016_fa9bf8afd0_b.jpg",
  },
  {
    id: "heart-leaved-aster",
    category: "pollinators",
    name: "Heart-Leaved Aster",
    description: "This plant grows up to 4 feet tall with hundreds of small light blue flowers. Unlike many other native flowering plants, this plant grows well in shady deciduous forests.",
    importance: "Heart-leaved Aster is an important source of nectar in the late summer and early fall for pollinators like monarch butterflies and many types of bees. They need this nectar to prepare for the winter months.",
    conservationTip: "",
    
  // STUDENTS: Add the names and website links for your sources.
  // "name" is what visitors click on.
  // "url" is the website they will visit.
  // Leave blank until you have researched your sources.

  source: "",

  sources: [
    {
      name: "Heart-leaved Aster: Native Wildflower for Pollinators",
      url: "https://plantnative.org/native-plants/heart-leaved-aster-aster-cordifolius.htm#:~:text=Heart-leaved%20Aster%20is%20an%20upright%20to%20arching%2C%20branched,branching%20widely%20and%20bearing%20numerous%20small%20flower%20heads.",
    },
    {
      name: "",
      url: "",
    },
    {
      name: "",
      url: "",
    },
  ],

    image: "https://live.staticflickr.com/3020/2973429258_236ca47675_b.jpg",
  },

  {
    id: "plant-5",
    category: "rewilding",
    name: "",
    description: "",
    importance: "",
    conservationTip: "",
    
  // STUDENTS: Add the names and website links for your sources.
  // "name" is what visitors click on.
  // "url" is the website they will visit.
  // Leave blank until you have researched your sources.

  source: "",

  sources: [
    {
      name: "",
      url: "",
    },
    {
      name: "",
      url: "",
    },
    {
      name: "",
      url: "",
    },
  ],

    image: "",
  },



  // ==========================================================
  // CATEGORY 5: REWILDING THE LAWN
  // ==========================================================

  {
    // STUDENTS: You can rename this category.
    title: "Rewilding the Lawn",

    // QUESTION 1:
    // What does rewilding a lawn mean?
    // How can it help Vermont biodiversity?
    description: "REPLACE THIS TEXT WITH YOUR DESCRIPTION",

    // QUESTION 2:
    // What can people do to make their lawns
    // more wildlife-friendly?
    conservationTip: "REPLACE THIS TEXT WITH YOUR TIP",
  },

];

