import { LayoutGridIcon, UsersIcon, CheckCircle2Icon } from "lucide-react";

export const DEFAULT_AVATAR_URL = "https://api.dicebear.com/8.x/initials/svg?backgroundType=gradientLinear&backgroundRotation=0,360&seed=";

export const PAGINATION_LIMIT = 10;

export const COMPANIES = [
    {
        name: "Asana",
        logo: "/assets/company-01.svg",
    },
    {
        name: "Tidal",
        logo: "/assets/company-02.svg",
    },
    {
        name: "Innovaccer",
        logo: "/assets/company-03.svg",
    },
    {
        name: "Linear",
        logo: "/assets/company-04.svg",
    },
    {
        name: "Raycast",
        logo: "/assets/company-05.svg",
    },
    {
        name: "Labelbox",
        logo: "/assets/company-06.svg",
    }
] as const;

export const PROCESS = [
    {
        title: "Create Your Workspace",
        description: "Set up your workspace and organize projects into intuitive kanban boards.",
        icon: LayoutGridIcon,
    },
    {
        title: "Invite Your Team",
        description: "Add team members and collaborate in real-time with live updates and comments.",
        icon: UsersIcon,
    },
    {
        title: "Track & Deliver",
        description: "Monitor task progress and deliver projects on schedule with timeline views.",
        icon: CheckCircle2Icon,
    },
] as const;

export const FEATURES = [
    {
        title: "Link shortening",
        description: "Create short links that are easy to remember and share.",
    },
    {
        title: "Advanced analytics",
        description: "Track and measure the performance of your links.",
    },
    {
        title: "Password protection",
        description: "Secure your links with a password.",
    },
    {
        title: "Custom QR codes",
        description: "Generate custom QR codes for your links.",
    },
    {
        title: "Link expiration",
        description: "Set an expiration date for your links.",
    },
    {
        title: "Team collaboration",
        description: "Share links with your team and collaborate in real-time.",
    },
] as const;

export const REVIEWS = [
    {
        name: "Sarah Mitchell",
        username: "Product Manager",
        avatar: "https://randomuser.me/api/portraits/women/1.jpg",
        rating: 5,
        review: "FlowSphere completely transformed how our team manages projects. The kanban boards are intuitive, and our team's collaboration has never been better."
    },
    {
        name: "Alex Chen",
        username: "Engineering Lead",
        avatar: "https://randomuser.me/api/portraits/men/1.jpg",
        rating: 5,
        review: "Finally a project management tool that actually works! Real-time updates keep everyone on the same page. Highly recommend to any growing team."
    },
    {
        name: "Jessica Taylor",
        username: "Design Director",
        avatar: "https://randomuser.me/api/portraits/women/2.jpg",
        rating: 4,
        review: "We switched from Jira and haven't looked back. FlowSphere is simpler, faster, and our team loves it. The UI is a breath of fresh air."
    },
    {
        name: "Marco Rossi",
        username: "Startup Founder",
        avatar: "https://randomuser.me/api/portraits/men/2.jpg",
        rating: 5,
        review: "As a bootstrapped startup, FlowSphere's pricing is perfect and the features are exactly what we need. The free tier alone is better than most paid competitors."
    },
    {
        name: "Emma Wilson",
        username: "Team Lead",
        avatar: "https://randomuser.me/api/portraits/women/3.jpg",
        rating: 4,
        review: "The drag-and-drop interface is so satisfying. Our sprint planning takes half the time it used to. Wonderful tool!"
    },
    {
        name: "David Kumar",
        username: "Project Coordinator",
        avatar: "https://randomuser.me/api/portraits/men/3.jpg",
        rating: 5,
        review: "We manage 50+ projects with FlowSphere. It scales beautifully and the support team is incredibly responsive. Worth every penny."
    },
    {
        name: "Lisa Anderson",
        username: "Agency Owner",
        avatar: "https://randomuser.me/api/portraits/women/4.jpg",
        rating: 5,
        review: "Managing multiple client projects is seamless now. The real-time collaboration features mean less meetings and more productivity."
    },
    {
        name: "Tom Rodriguez",
        username: "QA Manager",
        avatar: "https://randomuser.me/api/portraits/men/4.jpg",
        rating: 4,
        review: "FlowSphere replaced our entire project management stack. Better workflow, better visibility, better outcomes. Love it!"
    },
    {
        name: "Nina Petrov",
        username: "Developer",
        avatar: "https://randomuser.me/api/portraits/women/5.jpg",
        rating: 5,
        review: "This is how project management should be. Clean, fast, and gets out of your way. My team's velocity has improved noticeably."
    },
] as const;
