/* ==========================================================================
   Staan.Site — Easy Site Content & Placeholder Config
   --------------------------------------------------------------------------
   Edit this ONE file to change text, images, links, or add more placeholder
   cards. Photos are view-only on the website and must be changed here.

   All website content is read-only. Make changes in this file and reload the site.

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
    contactEmail: "stan@staan.site",
    socialLinks: [
      { label: "GitHub", url: "https://github.com/staan-site", handle: "@staan-site" },
      { label: "NetReach", url: "https://netreach.space", handle: "Owner" },
      { label: "NetBerry", url: "https://netberry.online", handle: "Subsidiary" }
    ],
    // Show a subtle hint inside empty placeholder boxes (set false for completely blank boxes)
    showPlaceholderHints: false,
    placeholderHintText: "Add image in content.js"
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
      image: "assets/7a69fca8504aa5a6cfbbb8e40a17057f.jpg", // e.g. "assets/photo-1.jpg" or "https://..."
      alt: "Photo placeholder 1",
      title: "White Stock @ Carshalton Ponds",
      caption: "Taken on Nikon D3200 more info on unsplash",
      link: "https://unsplash.com/@stannersstairlift" // Optional: URL to open from the preview lightbox
    },
    {
      id: "photo-2",
      image: "/assets/IMG_9667.JPG",
      alt: "Photo placeholder 2",
      title: "Holly in the light",
      caption: "Taken on Nikon D3200 @ Box Hill Dorking",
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
      image: "assets/NetBerry.png", // e.g. "assets/netreach.png" or "https://..."
      alt: "Project placeholder 1",
      title: "NetBerry Messenger",
      caption: "A working alternative to the now dead BlackBerry messenger *BBM*",
      link: "https://chat.netberry.online" // Optional: URL to your project / repo
    },
    {
      id: "project-2",
      image: "assets/SPOILER_image.png",
      alt: "Project placeholder 2",
      title: "NetReach more to come when time goes on",
      caption: "NetReach will return after the new year",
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
