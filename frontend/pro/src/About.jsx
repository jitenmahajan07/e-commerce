import React from 'react'
import './About.css'
import farmer from './images/farmer.jpg'
import fresh from './images/new.jpg'
import organic from './images/organic.avif'
import health from './images/health.jpg'
export default function About() {
  return (
    <div>

   <div class="banner">
        <div class="first"><img src={fresh} class="img-1"/></div>
        <div class="finfo">
            <h1 className='topic'>1. Unmatched Freshness and Quality</h1>
            <p class="p">- Farm-to-Table: Vegetables are harvested fresh daily and delivered directly to customers, ensuring optimal freshness.</p>
            <p class="p">-Hand-Picked Selection: Every item is carefully selected to meet the highest quality standards.
            </p>
           
        </div>
    </div>
    <div class="banner2">
     
     <div class="finfo2">
     <h1 className='topic'>2. 100% Organic and Chemical-Free Produce</h1>
         <p class="p">-Certified Organic: All produce is grown without synthetic pesticides, fertilizers, or GMOs.</p>
         <p class="p">-Healthier Choice: Organic vegetables are nutrient-rich and free from harmful chemicals, promoting better health.
         </p>
        
     </div>
     <div class="first2"><img src={organic} class="img-1"/></div>
 </div>

 <div class="banner">
        <div class="first"><img src={farmer} class="img-1"/></div>
        <div class="finfo">
            <h1 className='topic'>3. Supporting Local Farmers and Communities</h1>
            <p class="p">-Empowering Farmers: Partnerships with local farmers ensure fair pricing and a steady income for farming communities.</p>
            <p class="p">-Community Focus: A portion of proceeds often goes back into community initiatives, supporting education and local development.
            </p>
           
        </div>
    </div>
    <div class="banner2">
     
     <div class="finfo2">
     <h1 className='topic'>4. Health and Wellness Focus</h1>
         <p class="p">- Educational Content: Offers recipes, health tips, and guidance on the benefits of organic eating</p>
         <p class="p">- Wellness Partnership: Collaborates with nutritionists and health experts to promote healthy living.
         </p>
        
     </div>
     <div class="first2"><img src={health} class="img-1"/></div>
 </div>

    </div>
  )
}
