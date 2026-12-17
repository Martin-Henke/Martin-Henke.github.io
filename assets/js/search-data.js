// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "publications reversed chronological order. Images are present for first-author papers.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "See below for an overview of academic and professional history or click the icon above to download my full CV.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "projects-arctic-pisces",
          title: 'Arctic PISCES',
          description: "How wind-waves affect the seasonal cycle of landfast ice along the Beaufort and Chukchi coasts.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_pisces/";
            },},{id: "projects-alaskan-arctic-wave-resource-hindcast",
          title: 'Alaskan Arctic Wave Resource Hindcast',
          description: "A high-resolution simulation of Alaskan Arctic wave energy resources from 1979 to 2021.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_arctic_wave_hindcast/";
            },},{id: "projects-teamer-facility-partner",
          title: 'TEAMER Facility Partner',
          description: "Analysis of ocean and atmospheric conditions for industry partners planning coastal infrastructure.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_teamer/";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
