// src/data/coursedata.js
import course1 from "../assets/courses/course1.png";
import course2 from "../assets/courses/course2.png";
import course3 from "../assets/courses/course3.png";
import course4 from "../assets/courses/course4.png";
import course5 from "../assets/courses/course5.png";
import course6 from "../assets/courses/course6.png";
import course7 from "../assets/courses/course7.png";
import course8 from "../assets/courses/course8.png";
import course9 from "../assets/courses/course9.png";
import course10 from "../assets/courses/course10.png";

export const courses = [
  { id: 1, category: "DESIGN", categoryColor: "bg-orange-100 text-orange-600", image: course1, title: "Machine Learning A-Z™: Hands-On Python & R In Data Science", price: "$57", priceType: "Paid", rating: 5.0, studentsNumber: "265.7K", studentsLabel: "students", tools: ["HTML 5", "CSS 3"] },
  { id: 2, category: "DEVELOPMENTS", categoryColor: "bg-indigo-100 text-indigo-600", image: course2, title: "The Complete 2021 Web Development Bootcamp", price: "$57", priceType: "Paid", rating: 5.0, studentsNumber: "265.7K", studentsLabel: "students", tools: ["React", "Node.js"] },
  { id: 3, category: "BUSINESS", categoryColor: "bg-green-100 text-green-600", image: course3, title: "Learn Python Programming Masterclass", price: "$0", priceType: "Free", rating: 5.0, studentsNumber: "265.7K", studentsLabel: "students", tools: ["Laravel", "SaaS"] },
  { id: 4, category: "MARKETING", categoryColor: "bg-purple-100 text-purple-600", image: course4, title: "The Complete Digital Marketing Course - 12 Courses in 1", price: "$57", priceType: "Paid", rating: 5.0, studentsNumber: "265.7K", studentsLabel: "students", tools: ["Wordpress", "React"] },
  { id: 5, category: "IT & SOFTWARE", categoryColor: "bg-red-100 text-red-600", image: course5, title: "Reiki Level I, II and Master/Teacher Program", price: "$0", priceType: "Free", rating: 5.0, studentsNumber: "265.7K", studentsLabel: "students", tools: ["HTML 5", "Node.js"] },
  { id: 6, category: "MUSIC", categoryColor: "bg-yellow-100 text-yellow-600", image: course6, title: "The Complete Foundation Stock Trading Course", price: "$57", priceType: "Paid", rating: 5.0, studentsNumber: "265.7K", studentsLabel: "students", tools: ["CSS 3", "SaaS"] },
  { id: 7, category: "MARKETING", categoryColor: "bg-purple-100 text-purple-600", image: course7, title: "Beginner to Pro in Excel: Financial Modeling & Valuation", price: "$57", priceType: "Paid", rating: 5.0, studentsNumber: "265.7K", studentsLabel: "students", tools: ["React", "Laravel"] },
  { id: 8, category: "HEALTH & FITNESS", categoryColor: "bg-green-100 text-green-600", image: course8, title: "The Python Mega Course: Build 10 Real World Applications", price: "$57", priceType: "Free", rating: 5.0, studentsNumber: "265.7K", studentsLabel: "students", tools: ["Webflow", "Wordpress"] },
  { id: 9, category: "DESIGN", categoryColor: "bg-orange-100 text-orange-600", image: course9, title: "Copywriting – Become a Freelance Copywriter", price: "$57", priceType: "Paid", rating: 5.0, studentsNumber: "265.7K", studentsLabel: "students", tools: ["HTML 5", "CSS 3", "React"] },
  { id: 10, category: "LIFESTYLE", categoryColor: "bg-pink-100 text-pink-600", image: course10, title: "Google Analytics Certification – Learn How To Pass The Exam", price: "$57", priceType: "Free", rating: 5.0, studentsNumber: "265.7K", studentsLabel: "students", tools: ["Node.js", "Webflow"] },
];

export const courselist = [
  { id: 1, title: "Full Stack Web Development Bootcamp", category: "Development", tools: ["HTML 5", "CSS 3", "React", "Node.js"], rating: 3, duration: "6-12 Months", price:  "$57", priceType: "Paid", image: course1 },
  { id: 2, title: "React Frontend Mastery", category: "Development", tools: ["React", "CSS 3"], rating: 3, duration: "3-6 Months", price: 57, priceType: "Paid", image: course2 },
  { id: 3, title: "JavaScript Basics for Beginners", category: "Development", tools: ["HTML 5", "JavaScript"], rating: 2, duration: "1-3 Months", price: "$57", priceType: "Free", image: course3 },
  { id: 4, title: "IT Support & Networking Fundamentals", category: "IT & Software", tools: ["Networking", "Hardware"], rating: 1, duration: "3-6 Months", price:  "$57", priceType: "Paid", image: course4 },
  { id: 5, title: "Cyber Security Essentials", category: "IT & Software", tools: ["Security", "Linux"], rating: 1, duration: "1-3 Months", price:  "$57", priceType: "Free", image: course5 },
  { id: 6, title: "Cloud Computing with AWS", category: "IT & Software", tools: ["AWS", "Cloud"], rating: 2, duration: "6-12 Months", price:  "$57", priceType: "Paid", image: course6 },
  { id: 7, title: "Digital Marketing Complete Course", category: "Marketing", tools: ["SEO", "Google Ads"], rating: 2, duration: "3-6 Months", price:  "$57", priceType: "Paid", image: course7 },
  { id: 8, title: "Social Media Marketing Strategy", category: "Marketing", tools: ["Instagram", "Facebook"], rating: 4, duration: "1-3 Months", price:  "$57", priceType: "Paid", image: course8 },
  { id: 9, title: "Content Marketing Basics", category: "Marketing", tools: ["Content", "SEO"], rating: 3, duration: "1-4 Weeks", price:  "$57", priceType: "Free", image: course9 },
  { id: 10, title: "Email Marketing & Automation", category: "Marketing", tools: ["Mailchimp", "Automation"], rating: 4, duration: "1-7 Days", price:  "$57", priceType: "Paid", image: course10 },
  // Repeat pattern for all courses up to id 30 using course1 → course10 images
  { id: 11, title: "UI/UX Design Fundamentals", category: "Design", tools: ["Webflow", "HTML 5"], rating: 4, duration: "1-3 Months", price:  "$57", priceType: "Paid", image: course1 },
  { id: 12, title: "Advanced CSS & Modern Layouts", category: "Design", tools: ["CSS 3", "HTML 5"], rating: 3, duration: "1-4 Weeks", price:  "$57", priceType: "Free", image: course2 },
  { id: 13, title: "React + Redux Complete Guide", category: "Development", tools: ["React", "JavaScript"], rating: 4, duration: "3-6 Months", price:  "$57", priceType: "Paid", image: course3 },
  { id: 14, title: "Node.js Backend Development", category: "Development", tools: ["Node.js", "JavaScript"], rating: 3, duration: "3-6 Months", price:  "$57", priceType: "Paid", image: course4 },
  { id: 15, title: "Linux for Beginners", category: "IT & Software", tools: ["Linux", "Hardware"], rating: 2, duration: "1-3 Months", price:  "$57", priceType: "Free", image: course5 },
  { id: 16, title: "AWS Cloud Practitioner", category: "IT & Software", tools: ["AWS", "Cloud"], rating: 4, duration: "1-3 Months", price:  "$57", priceType: "Paid", image: course6 },
  { id: 17, title: "SEO Masterclass 2024", category: "Marketing", tools: ["SEO", "Content"], rating: 5, duration: "1-3 Months", price:  "$57", priceType: "Paid", image: course7 },
  { id: 18, title: "Facebook & Instagram Ads Bootcamp", category: "Marketing", tools: ["Facebook", "Instagram"], rating: 4, duration: "1-4 Weeks", price:  "$57", priceType: "Paid", image: course8 },
  { id: 19, title: "Yoga & Wellness Basics", category: "Health & Fitness", tools: ["Content"], rating: 3, duration: "6-12 Months", price:  "$57", priceType: "Free", image: course9 },
  { id: 20, title: "Music Production with FL Studio", category: "Music", tools: ["Hardware"], rating: 4, duration: "3-6 Months", price:  "$57", priceType: "Paid", image: course10 },
  { id: 21, title: "Advanced React Patterns", category: "Development", tools: ["React", "JavaScript"], rating: 4, duration: "3-6 Months", price:  "$57", priceType: "Paid", image: course1 },
  { id: 22, title: "TypeScript for Beginners", category: "Development", tools: ["TypeScript", "JavaScript"], rating: 3, duration: "1-3 Months", price:  "$57", priceType: "Free", image: course2 },
  { id: 23, title: "Fullstack Node.js Bootcamp", category: "Development", tools: ["Node.js", "React", "MongoDB"], rating: 5, duration: "6-12 Months", price:  "$57", priceType: "Paid", image: course3 },
  { id: 24, title: "UI/UX Design Advanced", category: "Design", tools: ["Figma", "Webflow"], rating: 4, duration: "3-6 Months", price:  "$57", priceType: "Paid", image: course4 },
  { id: 25, title: "Photoshop Masterclass", category: "Design", tools: ["Photoshop", "Illustrator"], rating: 3, duration: "1-3 Months", price:  "$57", priceType: "Free", image: course5 },
  { id: 26, title: "Advanced SEO Strategies", category: "Marketing", tools: ["SEO", "Google Analytics"], rating: 5, duration: "1-3 Months", price:  "$57", priceType: "Paid", image: course6 },
  { id: 27, title: "Content Writing Pro", category: "Marketing", tools: ["Content", "SEO"], rating: 4, duration: "1-4 Weeks", price:  "$57", priceType: "Free", image: course7 },
  { id: 28, title: "Advanced Python for Data Science", category: "Development", tools: ["Python", "Pandas", "NumPy"], rating: 5, duration: "6-12 Months", price:  "$57", priceType: "Paid", image: course8 },
  { id: 29, title: "AWS Solutions Architect", category: "IT & Software", tools: ["AWS", "Cloud"], rating: 4, duration: "3-6 Months", price:  "$57", priceType: "Paid", image: course9 },
  { id: 30, title: "Music Production Pro", category: "Music", tools: ["FL Studio", "Ableton"], rating: 4, duration: "3-6 Months", price:  "$57", priceType: "Paid", image: course10 },
];
