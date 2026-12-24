import type { Certification, Degree, ProfileSite, Publication } from "./types";

export const degrees: Degree[] = [
  {
    id: "sppu",
    title: "Bachelor of Engineering",
    institution: "Savitribai Phule Pune University",
    logo: "sppu_img.png",
    period: "2017 – 2020",
    url: "http://www.unipune.ac.in/",
    highlights: [
      "Core engineering subjects with specialised courses in software development.",
      "Completed courses on Deep Learning, Data Structures & Algorithms, Docker, Cloud Computing and Full Stack Development.",
      "Awarded a scholarship for placing in the top 10% of students and received an academic excellence award from a respected MLA.",
    ],
  },
  {
    id: "msbte",
    title: "Diploma in Engineering",
    institution: "Maharashtra State Board of Technical Education",
    logo: "msbte.png",
    period: "2015 – 2017",
    url: "https://msbte.org.in/",
    highlights: [
      "Built foundational engineering knowledge and problem-solving techniques.",
      "Explored programming, data structures and software development beyond the core syllabus.",
      "Took part in technical workshops and hands-on projects that sharpened analytical and coding skills.",
    ],
  },
  {
    id: "masai",
    title: "Full Stack Web Development Program",
    institution: "Masai School",
    logo: "masai_logo.png",
    period: "2020 – 2021",
    url: "https://www.masaischool.com/",
    highlights: [
      "Full-time, hands-on learning in JavaScript (ES6+), React, Node.js, Express, MongoDB and REST APIs.",
      "Built and deployed end-to-end web applications with Git, agile workflows and peer code reviews.",
      "Strengthened data structures, algorithms, problem solving and system design fundamentals.",
    ],
  },
];

export const certifications: Certification[] = [
  {
    id: "masai-fullstack",
    title: "Full Stack Web Development",
    issuer: "Masai School",
    logo: "masai_logo.png",
    url: "https://drive.google.com/file/d/1aEBsZLv6HWkKpuVgrAxdXsyShaGEDGjV/view?usp=sharing",
  },
  {
    id: "masai-dsa",
    title: "Data Structures & Algorithms",
    issuer: "Masai School",
    logo: "masai_logo.png",
    url: "https://drive.google.com/file/d/1aEBsZLv6HWkKpuVgrAxdXsyShaGEDGjV/view?usp=sharing",
  },
  {
    id: "scalar-docker",
    title: "Dockerization and Containerization",
    issuer: "Scalar Academy",
    logo: "scalar_logo.jpg",
    url: "https://drive.google.com/file/d/11Noqko6rh5q9Is9QTBR7IfQKaOpl6L4g/view?usp=sharing",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity — Network & Internet Security",
    issuer: "Online course",
    logo: "cyber_security_logo.png",
    url: "https://drive.google.com/file/d/1bxkPk6aPJPwBD2HZRvzH-73fXSioyeRt/view?usp=sharing",
  },
  {
    id: "gcp-k8s",
    title: "Kubernetes on GCP",
    issuer: "Qwiklabs",
    logo: "gcp_logo.png",
    url: "https://cloud.google.com/",
  },
  {
    id: "gcp-architecture",
    title: "Cloud Architecture",
    issuer: "Qwiklabs",
    logo: "gcp_logo.png",
    url: "https://cloud.google.com/",
  },
  {
    id: "testing",
    title: "Software Testing",
    issuer: "IJSREM",
    logo: "ijsremlogo.webp",
    url: "https://drive.google.com/file/d/1H50K1RMjJ5OZc-3rdFntpOlpRheumni_/view",
  },
  {
    id: "typing",
    title: "Typing (Golden)",
    issuer: "Ratatype",
    logo: "ratatype-cloud.webp",
    url: "https://www.ratatype.com/u5958471/certificate/en/",
  },
  {
    id: "ssl",
    title: "SSL Domain",
    issuer: "GoDaddy",
    logo: "GoDaddy-Logo.wine.png",
    url: "https://www.godaddy.com/en-in",
  },
];

export const profileSites: ProfileSite[] = [
  { name: "Medium", icon: "mdi:medium", url: "https://medium.com/@vaibhavmore24051997" },
  {
    name: "LeetCode",
    icon: "simple-icons:leetcode",
    url: "https://leetcode.com/mvaibhav131/",
  },
  {
    name: "HackerRank",
    icon: "simple-icons:hackerrank",
    url: "https://www.hackerrank.com/vaibhavmore2018/",
  },
  {
    name: "Replit",
    icon: "simple-icons:replit",
    url: "https://replit.com/@VaibhavMore4",
  },
  {
    name: "Postman",
    icon: "simple-icons:postman",
    url: "https://www.postman.com/mvaibhav131",
  },
  {
    name: "Coderbyte",
    icon: "mdi:code-braces",
    url: "https://coderbyte.com/profile/mvaibhav131",
  },
  {
    name: "CodeSandbox",
    icon: "simple-icons:codesandbox",
    url: "https://codesandbox.io/u/mvaibhav131",
  },
  {
    name: "CodeChef",
    icon: "simple-icons:codechef",
    url: "https://www.codechef.com/users/mvaibhav131",
  },
  {
    name: "Codeforces",
    icon: "simple-icons:codeforces",
    url: "https://codeforces.com/profile/mvaibhav131",
  },
  {
    name: "HackerEarth",
    icon: "simple-icons:hackerearth",
    url: "https://www.hackerearth.com/@mvaibhav131",
  },
];

export const publications: Publication[] = [
  {
    id: "ai-music",
    title:
      "AI-Driven Music Composition: Exploring Creativity and Collaboration between Humans and Machines",
    description:
      "AI-powered music composition offers a transformative approach to creative expression, providing a platform for collaboration between human emotion and computational innovation.",
    url: "https://drive.google.com/file/d/1GxxjCIbgyJo1evUigJa4kQyy6dRL8xt_/view?usp=drivesdk",
    year: 2023,
  },
  {
    id: "test-generation",
    title:
      "Enhancing Software Testing Efficiency: A Comparative Analysis of Automated Test Case Generation Techniques",
    description:
      "Compares model-based, combinatorial and random testing techniques, helping developers choose the right approach for their project's demands and priorities.",
    url: "https://drive.google.com/file/d/1H50K1RMjJ5OZc-3rdFntpOlpRheumni_/view?usp=drivesdk",
    year: 2023,
  },
];
