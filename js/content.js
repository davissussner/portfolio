/* ------------------------------------------------------------------
   ALL THE WORDS AND WORK ON THE SITE LIVE IN THIS FILE.
   Edit text between the quotes, save, refresh the page.
   Anything marked TODO is something only you can fill in.
------------------------------------------------------------------- */

window.CONTENT = {
  site: {
    name: "Davis Sussner",
    major: "Advertising & Public Relations",
    school: "University of Nebraska–Lincoln",
    // Top of the page: "I make ___" cycles through these words.
    makes: ["campaigns", "video", "design", "copy"],
    intro: "Co-creative director for UNL's NSAC team and corporate communications intern at HDR.",
    email: "davis@sussner.com",
    linkedin: "https://www.linkedin.com/in/davis-sussner-677b80257/",
    instagram: "",  // TODO paste a portfolio Instagram URL if you have one
  },

  about: {
    headshot: "assets/img/about/headshot.jpg",
    // TODO These paragraphs are a starting draft written from your resume. Make them sound like you.
    bio: [
      "I'm an Advertising and Public Relations major at the University of Nebraska–Lincoln, graduating in May 2027. I grew up in Plymouth, Minnesota, and a Scholastic National Art Award in high school is what pointed me toward a creative career.",
      "My work spans video, graphic design, photography and campaign strategy. Since May I've been co-creative director of UNL's team for the AAF National Student Advertising Competition, after spending the 2025–26 season on the creative team for Team 783's national campaign for NFL Playgrounds.",
      "Right now I'm a corporate communications intern at HDR, working from the Omaha and Lincoln offices. I edit and produce video for the HDR Foundation, cut podcasts and write for social, web and internal channels. Before that I interned in marketing at Sussner Design in Minneapolis.",
    ],
    facts: [
      { label: "Studying", value: "ADPR, UNL '27" },
      { label: "Based in", value: "Lincoln, NE" },
      { label: "Hometown", value: "Plymouth, MN" },
      { label: "Tools", value: "Adobe Premiere, Illustrator, Photoshop" },
    ],
  },

  /* PROJECTS
     category must be one of: Campaigns, Video, Design, Photography
     media item types:
       { type: "image", src, alt, caption, wide: true }
       { type: "video", src, poster, caption, vertical: true }      <- file hosted on this site
       { type: "embed", url: "", poster, caption }                  <- YouTube or Vimeo link
     For "embed", paste a YouTube or Vimeo link into url. Until you do,
     the poster shows with a "Video coming soon" label. */
  /* To hide a project without deleting it, add  hidden: true,  to it. */
  projects: [
    {
      id: "nsac-nfl-playgrounds",
      title: "NFL Playgrounds: Always Room for One More",
      client: "NFL · AAF National Student Advertising Competition",
      category: "Campaigns",
      year: "2026",
      cover: "assets/img/nsac/playgrounds-logo.jpg",
      // Home page scroll section: background, text color, big background word, a one-line blurb,
      // and 4–5 pieces that fly in and settle into a grid: 1 = big hero, 2 = beside it,
      // 3 = tall (portrait images or quote cards fit best), 4–5 = along the bottom.
      // A piece is an image path; { src, pos, posM } to set the crop's focal point
      // (posM = phones); { src, fit: "contain", bg } to show it whole on a matching
      // color (logos, prints, posters with text near the edges); or { text, note }.
      showcase: {
        bg: "#0b1626", ink: "#ffffff", word: "Playgrounds",
        blurb: "Team 783's national NSAC campaign uniting the NFL's youth programs under one brand.",
        assets: [
          "assets/img/video/nsac-manifesto.jpg",
          "assets/img/nsac/playgrounds-logo.jpg",
          { src: "assets/img/nsac/landing-top.jpg", pos: "left top" },
          { src: "assets/img/nsac/billboard-play-anyway.jpg", pos: "left center" },
          "assets/img/nsac/playgrounds-ecosystem.jpg",
        ],
      },
      summary: "Team 783's national campaign uniting the NFL's youth health and wellness programs under one brand, NFL Playgrounds, to reach the casual-fan families who don't know those programs exist.",
      role: "Creative team member",
      team: "Team 783, University of Nebraska–Lincoln",
      badge: "Includes full plans book",
      // The plans book shows as a big feature near the top of the page.
      book: {
        title: "The plans book",
        text: "The full 13-spread campaign plan we submitted to the AAF: research, audience and cultural tension, strategy, manifesto, creative executions, activations, media plan and budget, and measurement.",
        pdf: "assets/docs/nsac-team783-plans-book.pdf",
        pages: Array.from({ length: 13 }, (_, i) => `assets/img/nsac/plans-book/page-${String(i + 1).padStart(2, "0")}.jpg`),
      },
      stats: [
        { value: "1 in 6", label: "casual-fan parents can name an NFL youth program" },
        { value: "2,000+", label: "survey respondents, plus 20 focus group participants and 17 interviews" },
        { value: "$10M", label: "media budget across TV, OOH, social and in-venue" },
      ],
      story: [
        { heading: "The problem", text: "The NFL runs some of the most comprehensive youth wellness programs in American sports, but families credit them to the school, the coach or the community center. Our research showed this isn't a trust problem. It's a visibility problem." },
        { heading: "The insight", text: "Kids have lost about eight hours of free play a week since the 1970s, and the families who need playgrounds most are the least likely to have them. Across every community we spoke with, belonging mattered more than winning." },
        { heading: "The idea", text: "NFL Playgrounds brings PLAY 60, FLAG, Character Playbook and the league's other youth programs together in one ecosystem with one promise: there's always room for one more. It comes to life through two hero TV spots, a traveling Hometown Huddle festival, a UGC campaign and in-venue activation across 890+ youth sports venues." },
        { heading: "The goals", text: "A 25% lift in aided program awareness among casual fans, a 10-point shift toward seeing the NFL as community-first, and 50,000+ direct program registrations." },
      ],
      media: [
        { type: "embed", url: "https://youtu.be/YcBdccAUACY", poster: "assets/img/video/nsac-manifesto.jpg", caption: "Campaign manifesto", wide: true },
        { type: "embed", url: "https://youtu.be/X9S2Nsi7EwY", poster: "assets/img/video/nsac-tv-spot-1.jpg", caption: "Hero TV spot 1" },
        { type: "embed", url: "https://youtu.be/bGIDyAtLnYk", poster: "assets/img/video/nsac-tv-spot-2.jpg", caption: "Hero TV spot 2" },
        { type: "image", src: "assets/img/nsac/billboard-play-anyway.jpg", alt: "Billboard reading Play Anyway with kids playing football in the rain", caption: "Out of home: “Play Anyway.”", wide: true },
        { type: "image", src: "assets/img/nsac/billboard-play-as-you-are.jpg", alt: "Billboard reading Play As You Are with a football passed between hands", caption: "Out of home: “Play As You Are.”", wide: true },
        { type: "image", src: "assets/img/nsac/playgrounds-logo.jpg", alt: "NFL Playgrounds logo: the NFL shield over PLAY in pink and GROUNDS in green", caption: "The NFL Playgrounds logo" },
        { type: "image", src: "assets/img/nsac/playgrounds-ecosystem.jpg", alt: "NFL Playgrounds logo at the center of the league's youth programs", caption: "One platform for every youth program" },
        { type: "image", src: "assets/img/nsac/billboard-spanish.jpg", alt: "Spanish-language billboard reading Siempre hay lugar para uno más", caption: "Spanish-language OOH for bicultural families", wide: true },
        { type: "image", src: "assets/img/nsac/landing-page.jpg", alt: "NFL Playgrounds landing page with program finder and bus tour map", caption: "Campaign landing page", wide: true },
      ],
      links: [],
    },

    {
      id: "hdr",
      title: "HDR Corporate Communications",
      client: "HDR · Omaha and Lincoln, NE",
      category: "Video",
      year: "2026",
      cover: "assets/img/hdr/hdr-cover.svg",
      showcase: {
        bg: "#ecebe7", ink: "#1e1f1e", word: "HDR",
        blurb: "Video for the HDR Foundation and the copy behind HDR's employee spotlights on LinkedIn.",
        assets: [
          "https://i.ytimg.com/vi/5NISDiHJ6L0/maxresdefault.jpg",
          "assets/img/hdr/hdr-cover.svg",
          { text: "Meet Cesar Sandoval, M.S., a project accountant in Pennington, New Jersey. After more than 20 years in the U.S. Marine Corps…", note: "Employee spotlight copy" },
          { text: "Meet Wendy Nero, director of strategic initiatives in Fort Collins, Colorado.", note: "Employee spotlight copy" },
        ],
      },
      summary: "Video and copy for HDR, the employee-owned engineering and architecture firm, made as a corporate communications intern. I edit video for the HDR Foundation and HDR's social channels, and write employee spotlights for HDR's LinkedIn.",
      role: "Video editor and copywriter",
      stats: [],
      story: [],
      media: [],
      /* LinkedIn posts: { type: "linkedin", urn: "urn:li:ugcPost:…", caption, height }
         The urn is the number in the post's link (…ugcPost-1234567890…). */
      groups: [
        {
          title: "Video",
          text: "Features for the HDR Foundation and HDR's channels. For the HDR Canada Fund, I wrote and edited a feature on Pedal Foundation, a Vancouver nonprofit that gives free bikes to people facing financial barriers, told through HDR architect and volunteer Ryan Pendleton. For the Tampa office's employee-led Sustainability Stewards Program, I edited the full YouTube feature and the social cut, plus short-form culture video for LinkedIn.",
          media: [
            { type: "embed", url: "https://www.youtube.com/watch?v=bAb5OEg_LGA", poster: "https://i.ytimg.com/vi/bAb5OEg_LGA/maxresdefault.jpg", caption: "HDR Canada Fund: Pedal Foundation · YouTube · November 2026", wide: true },
            { type: "embed", url: "https://www.youtube.com/watch?v=5NISDiHJ6L0", poster: "https://i.ytimg.com/vi/5NISDiHJ6L0/maxresdefault.jpg", caption: "Our Tampa Sustainability Stewards · YouTube · August 2026", wide: true },
          ],
        },
        {
          columns: 3,
          media: [
            { type: "linkedin", urn: "urn:li:ugcPost:7506348066770382848", caption: "Sustainability Stewards · social cut", height: 500 },
            { type: "linkedin", urn: "urn:li:ugcPost:7488594386457481216", caption: "National Intern Day", height: 500 },
            { type: "linkedin", urn: "urn:li:ugcPost:7488951684451262464", caption: "HDR Foundation: Sarah Bellum's Bakery · I wrote the script for this cut", height: 500 },
          ],
        },
        {
          title: "Employee spotlights",
          text: "I write the copy for HDR's recurring LinkedIn employee spotlights, introducing the people behind the work: veterans, planners, designers and interns, each told through their path to HDR. Open a post to read the full profile.",
          columns: 3,
          media: [
            { type: "linkedin", urn: "urn:li:ugcPost:7524517980173488129", caption: "Cesar Sandoval · project accountant, Marine veteran", height: 780 },
            { type: "linkedin", urn: "urn:li:ugcPost:7508888050446254080", caption: "Stephano Valentin Miranda · senior transportation planner", height: 780 },
            { type: "linkedin", urn: "urn:li:ugcPost:7503505389725036544", caption: "Andrew Elmer · director of sports & recreation", height: 780 },
            { type: "linkedin", urn: "urn:li:ugcPost:7488991381571584001", caption: "Kore Oyelese · water/wastewater intern", height: 780 },
            { type: "linkedin", urn: "urn:li:ugcPost:7482549067449892865", caption: "Ricardo Escobar · design coordinator", height: 780 },
            { type: "linkedin", urn: "urn:li:ugcPost:7474901142930493440", caption: "Kenneth Simmons · Army/USACE managing director", height: 780 },
            { type: "linkedin", urn: "urn:li:ugcPost:7468690820573933568", caption: "Wendy Nero · director of strategic initiatives", height: 780 },
          ],
        },
      ],
      links: [{ label: "Watch on YouTube", href: "https://www.youtube.com/watch?v=5NISDiHJ6L0" }],
    },

    {
      id: "production-house",
      title: "Production House",
      client: "University of Nebraska–Lincoln",
      category: "Video",
      year: "2025–26",
      cover: "assets/img/video/production-house-cover.jpg",
      showcase: {
        bg: "#0a0a0a", ink: "#ffffff", word: "Production",
        blurb: "Shooting and editing features for UNL partners, from campus police to Nebraska farms.",
        assets: [
          { src: "assets/img/video/unlpd-hit-and-run.jpg", pos: "left center" },
          { src: "assets/img/video/production-house-cover.jpg", pos: "center 35%", posM: "left center" },
          "assets/img/video/orchesis-dance.jpg",
          { src: "assets/img/video/on-farm-soil.jpg", pos: "center 40%" },
        ],
      },
      summary: "Production House is a University of Nebraska–Lincoln class where students make videos for real clients. I'm a videographer and editor, shooting and editing client projects.",
      role: "Videographer and editor",
      stats: [],
      story: [],
      media: [
        { type: "embed", url: "https://youtu.be/ApB388O3MeE", poster: "assets/img/video/on-farm-nitrogen.jpg", caption: "On-Farm Nitrogen Management · built from interviews with Nebraska farmers", wide: true },
        { type: "embed", url: "https://youtu.be/rFnRGBVKP3M", poster: "assets/img/video/orchesis-dance.jpg", caption: "Orchesis Dance Group · promo for a UNL dance group", wide: true },
        { type: "embed", url: "https://youtu.be/HEYdGVqnNCU", poster: "assets/img/video/unlpd-hit-and-run.jpg", caption: "UNLPD: Hit and Run · public safety explainer for the University of Nebraska–Lincoln Police Department", wide: true },
        { type: "video", hidden: true, src: "assets/video/social-sept-7.mp4", poster: "assets/img/video/social-sept-7.jpg", caption: "Social: Labor Day", vertical: true },
        { type: "video", hidden: true, src: "assets/video/social-oct-7.mp4", poster: "assets/img/video/social-oct-7.jpg", caption: "Social: October", vertical: true },
        { type: "video", hidden: true, src: "assets/video/social-nov-2.mp4", poster: "assets/img/video/social-nov-2.jpg", caption: "Social: November", vertical: true },
        { type: "video", hidden: true, src: "assets/video/ending-reel.mp4", poster: "assets/img/video/ending-reel.jpg", caption: "Logo end-card animation" },
      ],
      links: [],
    },

    {
      id: "ripple-effect",
      title: "The Ripple Effect",
      client: "Pursuing Positivity · UNL",
      category: "Campaigns",
      year: "2025",
      cover: "assets/img/ripple/cover.jpg",
      showcase: {
        bg: "linear-gradient(180deg, #eaf6fd 0%, #9fd0ee 100%)", bgSolid: "#d6ecf8", ink: "#0f2f47", word: "Ripple",
        blurb: "A compliment chain across campus, and the brand, interviews and site behind it.",
        assets: [
          "assets/img/ripple/video-poster.jpg",
          { text: "“I love the cowboy boots!”", note: "Received by Jonas" },
          { text: "“Your smile is very contagious!”", note: "Received by Meleah" },
          { src: "assets/img/ripple/banner.jpg", pos: "center 40%" },
        ],
      },
      summary: "A campus experience that spread positivity one compliment at a time. Each participant received a compliment written just for them, then wrote one for the person behind them in line, starting a chain we called a ripple.",
      role: "Graphic design, interviews and web design",
      team: "Pursuing Positivity: Lola Hofmann, Davis Sussner, John Tejral, Josh Dozler",
      stats: [
        { value: "100%", label: "of participants reported their emotional well-being went up or stayed the same" },
        { value: "+2.27", label: "average increase in self-rated emotional state, before vs. after" },
        { value: "15%", label: "couldn't remember the last time they'd received a compliment" },
      ],
      story: [
        { heading: "The idea", text: "We wanted to reach as many people as possible with compliments. But what's more personal than a few people complimenting everyone? Participants complimenting each other. Every person in line passed a personalized compliment to the person behind them." },
        { heading: "The experience", text: "We set up a table outside the Nebraska Union. Each participant was greeted with a compliment written for them, wrote one for the next person, then sat down for an on-camera interview about how it felt and about their relationship with compliments." },
        { heading: "My part", text: "I designed The Ripple Effect identity (the ripple-drop logo and wave banner), conducted the participant interviews, and helped build the campaign website." },
      ],
      media: [
        { type: "video", src: "assets/video/ripple-effect.mp4", poster: "assets/img/ripple/video-poster.jpg", caption: "The Ripple Effect · 0:30", wide: true },
        { type: "image", src: "assets/img/ripple/banner.jpg", alt: "The Ripple Effect banner with the ripple-drop logo over layered blue waves", caption: "Campaign banner", wide: true },
        { type: "image", src: "assets/img/ripple/logo-wordmark.jpg", alt: "Ripple-drop logo with The Ripple Effect wordmark", caption: "Logo" },
        { type: "image", src: "assets/img/ripple/participant-card.jpg", alt: "Participant holding up the compliment card they received", caption: "A participant with their compliment card" },
      ],
      links: [{ label: "Visit the campaign site", href: "https://pursuingpositivity.wixsite.com/the-ripple-effect" }],
    },

    {
      id: "delta-tau-delta",
      title: "Delta Tau Delta Merch & Rush",
      client: "Delta Tau Delta, Nebraska",
      category: "Design",
      year: "2025",
      cover: "assets/img/design/mash-cover.jpg",
      showcase: {
        bg: "#161515", ink: "#f2f0ec", word: "MASH Week",
        blurb: "A redesigned MASH Week hoodie for a VA philanthropy, plus summer rush.",
        assets: [
          { src: "assets/img/design/mash-hoodie-back.jpg", pos: "center 30%" },
          { src: "assets/img/design/mash-back-print.jpg", fit: "contain", bg: "#141414" },
          "assets/img/design/mash-hoodie-front.jpg",
          { src: "assets/img/design/mash-character.jpg", fit: "contain", bg: "#141414" },
          { src: "assets/img/design/dtd-summer-rush-2025.jpg", fit: "contain", bg: "#c0cdd3" },
        ],
      },
      summary: "Design work for my fraternity: a redesigned hoodie for MASH Week, our philanthropy week benefiting the VA, plus the Summer Rush 2025 recruitment flyer.",
      role: "Designer",
      stats: [],
      story: [],
      /* Groups split a project page into labeled sections.
         layout: "split" puts one image beside the text.
         tone: "dark" shows images on matching dark panels. */
      groups: [
        {
          title: "MASH Week 2025 hoodie",
          text: "MASH Week is our chapter's philanthropy week, with the money raised going to the VA. The previous MASH design was inappropriate, so I rebuilt it from scratch: distressed ΔΤΔ letters on the front, and on the back a custom helmet character inside “MASH: The Delt Way,” something members could wear proudly while supporting veterans.",
          media: [
            { type: "image", src: "assets/img/design/mash-hoodie-front.jpg", alt: "Black hoodie with a distressed white Delta Tau Delta and M*A*S*H 2025 print on the front", caption: "Front" },
            { type: "image", src: "assets/img/design/mash-hoodie-back.jpg", alt: "Back of a black hoodie printed with MASH The Delt Way and a helmet character", caption: "Back" },
          ],
        },
        {
          title: "Before and after",
          text: "The redesign keeps what the chapter recognizes (the bold MASH letters, the helmet, “The Delt Way”) and replaces the old pin-up figure with a character built for a cause about veterans.",
          tone: "compare",
          media: [
            { type: "image", src: "assets/img/design/mash-original-print.jpg", alt: "The original MASH back print on an old gray crewneck", caption: "Before: the original print" },
            { type: "image", src: "assets/img/design/mash-back-print.jpg", alt: "Redesigned MASH The Delt Way lettering with a kicking helmet character", caption: "After: the 2025 redesign" },
          ],
        },
        {
          tone: "dark",
          media: [
            { type: "image", src: "assets/img/design/mash-front-print.jpg", alt: "Distressed Delta Tau Delta letters over M*A*S*H 2025", caption: "Front print" },
            { type: "image", src: "assets/img/design/mash-character.jpg", alt: "Illustrated army helmet with Delta Tau Delta letters and a kicking leg", caption: "Helmet character" },
          ],
        },
        {
          title: "Summer Rush 2025",
          text: "A recruitment flyer for seven summer rush events, from Omaha and Lincoln to Minneapolis and Chicago, set over a gritty, hand-textured race car illustration.",
          layout: "split",
          media: [
            { type: "image", src: "assets/img/design/dtd-summer-rush-2025.jpg", alt: "Summer Rush 2025 flyer with event dates over an illustrated race car" },
          ],
        },
      ],
      media: [],
      links: [],
    },

    {
      id: "photography-level-2",
      hidden: true, // delete this line to show the project again
      title: "Photography: Four Ways to Appeal",
      client: "Photography coursework",
      category: "Photography",
      year: "",
      cover: "assets/img/photo/class/graphically-appealing2.jpg",
      summary: "A series built around four photographic goals: emotionally appealing, graphically appealing, informative and intimate.",
      role: "Photographer",
      stats: [],
      story: [],
      media: [
        { type: "image", src: "assets/img/photo/class/emotionally-appealing1.jpg", alt: "Friend mid-dive onto a backyard slip and slide", caption: "Emotionally appealing" },
        { type: "image", src: "assets/img/photo/class/emotionally-appealing2.jpg", alt: "Friends wrestling in camo on a grass field", caption: "Emotionally appealing" },
        { type: "image", src: "assets/img/photo/class/graphically-appealing1.jpg", alt: "Still pond under a clear evening sky", caption: "Graphically appealing" },
        { type: "image", src: "assets/img/photo/class/graphically-appealing2.jpg", alt: "Small group on a grassy island with reflections in the water", caption: "Graphically appealing" },
        { type: "image", src: "assets/img/photo/class/informative1.jpg", alt: "Students playing a lawn game outside campus houses", caption: "Informative" },
        { type: "image", src: "assets/img/photo/class/informative2.jpg", alt: "Campsite of tents and people beside a lake", caption: "Informative" },
        { type: "image", src: "assets/img/photo/class/intimate1.jpg", alt: "Friends walking arm in arm away from the camera", caption: "Intimate" },
        { type: "image", src: "assets/img/photo/class/intimate2.jpg", alt: "Smiling portrait with face paint at sunset", caption: "Intimate" },
      ],
      links: [],
    },
  ],

  resume: {
    pdf: "assets/docs/davis-sussner-resume.pdf",
    education: [
      { title: "Advertising & Public Relations", org: "University of Nebraska–Lincoln", dates: "Expected May 2027" },
    ],
    experience: [
      {
        title: "Co-Creative Director", org: "AAF National Student Advertising Competition · University of Nebraska–Lincoln", dates: "May 2026–Present",
        points: [
          "Lead creative team meetings and concepting for UNL's 2026–27 Rocket Mortgage campaign",
        ],
      },
      {
        title: "Creative Team Member", org: "AAF NSAC Team 783 · University of Nebraska–Lincoln", dates: "Oct 2025–May 2026",
        points: [
          "Worked on the creative team for the full NFL Playgrounds campaign, from concepting through TV spots, out-of-home, the event activation and the final plans book",
        ],
      },
      {
        title: "Corporate Communications Intern", org: "HDR · Omaha and Lincoln, NE", dates: "May 2026–Present",
        points: [
          "Edit and produce video for the HDR Foundation, HDR's employee-funded philanthropy, including the Tampa Sustainability Stewards and HDR Canada Fund Pedal Foundation features",
          "Create employee culture stories, event coverage and short-form social video; ran camera for an architecture event",
          "Edit podcast audio and cut promotional clips for social channels",
          "Write social posts, web and project stories, internal communications, and video and podcast scripts",
        ],
      },
      {
        title: "Videographer & Editor", org: "Production House · University of Nebraska–Lincoln", dates: "2025–Present",
        points: [
          "Shoot and edit videos for clients including the UNL Police Department, Orchesis Dance Group and an on-farm nitrogen management series",
        ],
      },
      {
        title: "Marketing Intern", org: "Sussner Design · Minneapolis, MN", dates: "May–Aug 2025",
        points: [
          "Managed email marketing campaigns and optimized content for engagement",
          "Created written, video and image content for the blog, newsletter and website",
          "Helped design customer surveys that led to more targeted marketing",
          "Built a database of marketing assets to speed up campaign work",
        ],
      },
      {
        title: "Server & Host", org: "Blue Sushi Sake Grill · Lincoln, NE", dates: "Nov 2024–Sept 2026",
        points: ["Kept service calm and personal for large parties during busy shifts"],
      },
      { title: "Laborer", org: "Franklin Press Inc · Plymouth, MN", dates: "2020–2024", points: [] },
    ],
    honors: ["Scholastic National Art Award", "AAF NSAC 2026, Team 783"],
    skills: ["Video production & editing", "Podcast editing", "Copywriting & scriptwriting", "Corporate communications", "Campaign strategy", "Graphic design", "Photography", "Social media", "Email marketing", "Market research"],
  },
};
