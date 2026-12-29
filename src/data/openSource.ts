// Open-source projects with pull requests from Ayush277. The counts are the
// starting point; the section refreshes them from /api/pull-requests, so a
// project moves to "Merged" by itself once a pull request lands there.
export type OpenSourceProject = {
  name: string;
  repo: string;
  logo: string;
  merged: number;
  open: number;
  // A fix that landed in a maintainer's own pull request, with Ayush as co-author.
  coAuthoredIn?: string;
};

export const openSourceProjects: OpenSourceProject[] = [
  { name: "Clipy", repo: "clipy-recorder/clipy", logo: "/oss/clipy.png", merged: 7, open: 0 },
  { name: "Mozark Optics", repo: "mozarkai/optics-framework", logo: "/oss/optics.png", merged: 2, open: 2 },
  { name: "Mongoose", repo: "Automattic/mongoose", logo: "/oss/mongoose.png", merged: 1, open: 1 },
  { name: "Plunk", repo: "useplunk/plunk", logo: "/oss/plunk.png", merged: 1, open: 0 },
  { name: "Zag", repo: "chakra-ui/zag", logo: "/oss/chakra-ui.png", merged: 1, open: 0 },
  {
    name: "MikroORM",
    repo: "mikro-orm/mikro-orm",
    logo: "/oss/mikro-orm.png",
    merged: 1,
    open: 0,
    coAuthoredIn: "https://github.com/mikro-orm/mikro-orm/pull/9062",
  },
  { name: "NocoDB", repo: "nocodb/nocodb", logo: "/oss/nocodb.png", merged: 0, open: 6 },
  { name: "React Flow", repo: "xyflow/xyflow", logo: "/oss/xyflow.png", merged: 0, open: 2 },
  { name: "Slate", repo: "ianstormtaylor/slate", logo: "/oss/slate.png", merged: 0, open: 2 },
  { name: "Sequelize", repo: "sequelize/sequelize", logo: "/oss/sequelize.png", merged: 0, open: 2 },
  { name: "Lingui", repo: "lingui/js-lingui", logo: "/oss/lingui.png", merged: 0, open: 3 },
  { name: "SigNoz", repo: "SigNoz/signoz", logo: "/oss/signoz.png", merged: 0, open: 1 },
  { name: "Plane", repo: "makeplane/plane", logo: "/oss/plane.png", merged: 0, open: 1 },
  { name: "Infisical", repo: "Infisical/infisical", logo: "/oss/infisical.png", merged: 0, open: 1 },
  { name: "Mantine", repo: "mantinedev/mantine", logo: "/oss/mantine.png", merged: 0, open: 1 },
  { name: "TypeORM", repo: "typeorm/typeorm", logo: "/oss/typeorm.png", merged: 0, open: 1 },
  { name: "Crawl4AI", repo: "unclecode/crawl4ai", logo: "/oss/crawl4ai.png", merged: 0, open: 1 },
  { name: "Docling", repo: "docling-project/docling", logo: "/oss/docling.png", merged: 0, open: 1 },
  { name: "Cheerio", repo: "cheeriojs/cheerio", logo: "/oss/cheerio.png", merged: 0, open: 1 },
  { name: "BlockNote", repo: "TypeCellOS/BlockNote", logo: "/oss/blocknote.png", merged: 0, open: 1 },
  { name: "Umami", repo: "umami-software/umami", logo: "/oss/umami.png", merged: 0, open: 1 },
  { name: "Scalar", repo: "scalar/scalar", logo: "/oss/scalar.png", merged: 0, open: 1 },
  { name: "Maxun", repo: "getmaxun/maxun", logo: "/oss/maxun.png", merged: 0, open: 1 },
  { name: "openstatus", repo: "openstatusHQ/openstatus", logo: "/oss/openstatus.png", merged: 0, open: 1 },
];
