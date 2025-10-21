import React from 'react'
import './App.css'
import Card from './Components/Card'

const App = () => {
   const jobsData = [
  {
    brandLogo: "https://thumbs.dreamstime.com/b/meta-logo-icon-american-multinational-company-parent-organization-facebook-instagram-whatsapp-others-vector-233392134.jpg",
    companyName: "Meta",
    datePosted: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$85/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/thumbnails/027/127/473/small_2x/microsoft-logo-microsoft-icon-transparent-free-png.png",
    companyName: "Microsoft",
    datePosted: "5 days ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/014/018/561/non_2x/amazon-logo-on-transparent-background-free-vector.jpg",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$95/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    companyName: "Google",
    datePosted: "1 day ago",
    post: "Product Designer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$150/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://i.ytimg.com/vi/GV3HUDMQ-F8/maxresdefault.jpg",
    companyName: "Netflix",
    datePosted: "4 days ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$110/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://images.seeklogo.com/logo-png/32/1/tesla-logo-png_seeklogo-329764.png",
    companyName: "Tesla",
    datePosted: "6 days ago",
    post: "Software Engineer",
    tag1: "Contract",
    tag2: "Junior Level",
    pay: "$100/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
    companyName: "IBM",
    datePosted: "3 days ago",
    post: "Data Analyst",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2017/02/Apple-Logosu.png",
    companyName: "Apple",
    datePosted: "2 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$130/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/LinkedIn_icon.svg/1024px-LinkedIn_icon.svg.png",
    companyName: "LinkedIn",
    datePosted: "5 days ago",
    post: "Frontend Engineer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$115/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://blog.logomaster.ai/hs-fs/hubfs/adobe-logo-2017.jpg?width=662&height=447&name=adobe-logo-2017.jpg",
    companyName: "Adobe",
    datePosted: "1 day ago",
    post: "Graphic Designer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$80/hr",
    location: "Mumbai, India"
  }
];
console.log(jobsData);
  return (
    <div className='parent'>
      {jobsData.map(function(elem,idx){
        return <div key={idx}>
          <Card company={elem.companyName} post={elem.post}tag1={elem.tag1}tag2={elem.tag2}datePosted={elem.datePosted}brandLogo={elem.brandLogo}pay={elem.pay}location={elem.location}></Card>
        </div>
      })}
      
      
    </div>
  )
}

export default App