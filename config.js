const config = {
  appName: "Chamby",
  appDescription:
    "A Mac app that sees what you're working on, knows what you did and checks off your Linear tasks for you, with your confirmation. Nobody has to chase anybody.",
  domainName: "chamby-kappa.vercel.app",
  downloadUrl: "https://github.com/Foralitos/chamby-releases/releases/latest/download/Chamby-arm64.dmg",
  githubAppUrl: "https://github.com/Foralitos/chamby-releases",
  githubWebUrl: "https://github.com/Foralitos/superintelligence-hack-teams",
  minMacOS: "macOS 14+",
  crisp: {
    id: "",
    onlyShowOnRoutes: ["/"],
  },
  stripe: {
    plans: [],
  },
  aws: {
    bucket: "",
    bucketUrl: "",
    cdn: "",
  },
  resend: {
    fromNoReply: "Chamby <hola@chamby.app>",
    fromAdmin: "Fora en Chamby <hola@chamby.app>",
    supportEmail: "hola@chamby.app",
  },
  colors: {
    theme: "light",
    main: "#2597d0",
  },
  auth: {
    loginUrl: "/",
    callbackUrl: "/",
  },
};

export default config;
