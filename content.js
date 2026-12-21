/* ==========================================================================
   Staan.Site — Easy Site Content & Placeholder Config
   --------------------------------------------------------------------------
   Edit this ONE file to change text, images, links, or add more placeholder
   cards to Tab 2 (Photos / Camera icon) and Tab 3 (Projects / Folder icon).

   Tip: You can also press "E" on the website (or click the small edit icon
   in the bottom-right corner) to add, swap, or reorder cards visually and
   download an updated copy of this content.js file!

   How to add an image:
   1. Put your image file inside the `assets/` folder (e.g. `assets/shot1.jpg`)
      OR use any full https:// image URL.
   2. Set `image: "assets/shot1.jpg"` on the card below.
   3. Leave `image: ""` to keep it as a clean placeholder box.
   ========================================================================== */

window.SITE_CONTENT = {
  // Top navigation bar & Contact modal
  profile: {
    siteName: "Staan.Site",
    pageTitle: "Staan.Site — Portfolio",
    metaDescription: "Personal site of Stan — full-time student, owner of NetReach and NetBerry.",
    avatar: "assets/avatar.png",
    avatarAlt: "Stan chibi avatar",
    contactButtonLabel: "Contact Me",
    contactTitle: "Contact Stan",
    contactSubtitle: "Reach out for projects, NetReach, NetBerry, or collaborations.",
    contactEmail: "hello@staan.site",
    socialLinks: [
      { label: "GitHub", url: "https://github.com/staan-site", handle: "@staan-site" },
      { label: "NetReach", url: "#", handle: "Owner" },
      { label: "NetBerry", url: "#", handle: "Subsidiary" }
    ],
    // Show a subtle hint inside empty placeholder boxes (set false for completely blank boxes)
    showPlaceholderHints: true,
    placeholderHintText: "Add image in content.js or press E"
  },

  // Tab 1: Home (House icon) — notification/message glass cards
  messages: [
    {
      id: "msg-stan",
      type: "avatar",
      title: "New message from Stan",
      body: "Hello, Welcome to my site, I am a full time student who owns NetReach and the subsidiary NetBerry. Stick around and enjoy some of my projects I am sharing to the internet!",
      avatar: "assets/avatar.png"
    },
    {
      id: "msg-credits",
      type: "alert",
      title: "New message from Credits App",
      body: "Credits to David/wawa for designing the website!"
    }

    // --- COPY & PASTE TO ADD ANOTHER MESSAGE CARD ON HOME ---
    // ,{
    //   id: "msg-custom",
    //   type: "alert", // "avatar" or "alert"
    //   title: "New message from Updates",
    //   body: "Your custom message goes here."
    // }
  ],

  // Tab 2: Photos / Gallery (Camera icon)
  // Duplicate any block below to add more cards — the grid wraps automatically.
  photos: [
    {
      id: "photo-1",
      image: "", // e.g. "assets/photo-1.jpg" or "https://..."
      alt: "Photo placeholder 1",
      title: "Photo 1",
      caption: "Lorem Ipsum dolor sit amet\nmollit anim id est laborum",
      link: "" // Optional: URL to open from the preview lightbox
    },
    {
      id: "photo-2",
      image: "",
      alt: "Photo placeholder 2",
      title: "Photo 2",
      caption: "Lorem Ipsum dolor sit amet\nmollit anim id est laborum",
      link: ""
    }

    // --- COPY & PASTE TO ADD ANOTHER PHOTO PLACEHOLDER ---
    // ,{
    //   id: "photo-3",
    //   image: "",
    //   alt: "Photo placeholder 3",
    //   title: "Photo 3",
    //   caption: "Write a short caption here\nSecond line optional",
    //   link: ""
    // }
  ],

  // Tab 3: Projects (Folder icon)
  // Duplicate any block below to add more cards — the grid wraps automatically.
  projects: [
    {
      id: "project-1",
      image: "", // e.g. "assets/netreach.png" or "https://..."
      alt: "Project placeholder 1",
      title: "Project 1",
      caption: "Lorem Ipsum dolor sit amet\nmollit anim id est laborum",
      link: "" // Optional: URL to your project / repo
    },
    {
      id: "project-2",
      image: "",
      alt: "Project placeholder 2",
      title: "Project 2",
      caption: "Lorem Ipsum dolor sit amet\nmollit anim id est laborum",
      link: ""
    }

    // --- COPY & PASTE TO ADD ANOTHER PROJECT PLACEHOLDER ---
    // ,{
    //   id: "project-3",
    //   image: "",
    //   alt: "Project placeholder 3",
    //   title: "Project 3",
    //   caption: "Write a short description here\nSecond line optional",
    //   link: "https://github.com/staan-site"
    // }
  ]
};
