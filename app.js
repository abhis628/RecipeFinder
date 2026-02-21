
async function searchRecipes() {
    const ingredient=document.getElementById("ingredientInput").value.trim();
    const container=document.getElementById("recipeContainer");

    if(!ingredient){
        alert("Enter ingredient");
        return;
    }

    container.innerHTML="";

    try{
        const res=await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
        const data=await res.json();

        if(!data.meals){
            container.innerHTML="<h2 style='color:white'>No recipes found</h2>"
            return;
        }

        for(let meal of data.meals){
            const detailRes=await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`);
            const detailData=await detailRes.json();
            const recipe=detailData.meals[0];

            container.innerHTML+=`
            <div class="card">
               <img src="${recipe.strMealThumb}">
               <div class="card-content">
                 <h3> ${recipe.strMeal}</h3>
                 <P> ${recipe.strInstructions.substring(0,100)}...</p>
                 <a herf="${recipe.strYoutube}" target="_blank">Watch Video</a>
                 </div>
                 </div>
            
            `;
        }
    }catch(err){
         container.innerHTML="<h2 style='color:white'>Error loading data</h2>";
        }
}