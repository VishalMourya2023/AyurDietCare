
import React, { useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

/* ---------- Meal Card Component ---------- */
function MealCard({ name, img, quantity, calories, rasa, onRecipe }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-green-500 bg-white py-4 px-2 shadow-sm hover:shadow-md transition">
      {/* Left Section */}
      <div className="flex items-center gap-4 ">
        <img
          src={img}
          alt={name}
          className="h-14 w-14 rounded-full object-cover ring-2 ring-green-200"
        />
        <div>
          <div className="text-lg font-semibold text-gray-800 leading-tight">
            {name}
          </div>
          <button
            type="button"
            onClick={onRecipe}
            className="mt-1 inline-flex items-center rounded-full border border-green-600 px-3 py-0.5 text-sm font-medium text-green-700 hover:bg-green-700 hover:text-white"
          >
            Recipe
          </button>
        </div>
      </div>

      {/* Right Section */}
      <div className="text-sm mr-5 text-gray-700 leading-5">
        <div>
          <span className="font-semibold">Quantity:</span> {quantity}
        </div>
        <div>
          <span className="font-semibold">Calories:</span> {calories}
        </div>
        <div>
          <span className="font-semibold">Rasa:</span> {rasa}
        </div>
      </div>
    </div>
  );
}

/* ---------- Meal Section Component ---------- */
function MealSection({ title, items }) {
  return (
    <section className="mb-10">
      <h2 className="mb-4 text-4xl sm:text-3xl font-extrabold text-green-700">
        {title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {items.map((item, i) => (
          <MealCard key={`${title}-${i}`} {...item} />
        ))}
      </div>
    </section>
  );
}

/* ---------- Lifestyle Recommendations ---------- */
function LifestyleRow() {
  const items = [
    { label: "Sleep Cycle", value: "7–8 hours per night" },
    { label: "Water Intake", value: "3–4 liters per day" },
    { label: "Yoga", value: "30 min per day" },
  ];

  return (
    <section className="mt-8">
      <h3 className="text-2xl font-bold text-green-700 mb-4">
        Lifestyle Recommendations
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {items.map((x) => (
          <div
            key={x.label}
            className="rounded-xl border border-green-300 bg-white p-4 shadow-sm"
          >
            <div className="text-lg font-semibold text-gray-800">{x.label}</div>
            <div className="mt-1 text-gray-600">{x.value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Diet Header ---------- */
function DietHeader() {
  return (
    <div className="mb-10 rounded-xl border border-green-200 bg-green-50 p-6 shadow">
      {/* Profile Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
        <img
          src="https://randomuser.me/api/portraits/women/44.jpg"
          alt="Profile"
          className="h-24 w-24 rounded-full object-cover ring-2 ring-green-300"
        />
        <div className="grid grid-cols-1 md:grid-cols-5 gap-x-12 gap-y-2">
          <p>
            <span className="font-semibold">Name:</span> SK Sharma
          </p>
          <p>
            <span className="font-semibold">Gender:</span> Female
          </p>
          <p>
            <span className="font-semibold">ID:</span> SKSh98562345
          </p>
          <p>
            <span className="font-semibold">Disease:</span> Diabetes
          </p>
          <p>
            <span className="font-semibold">Age:</span> 34 years
          </p>
          <p>
            <span className="font-semibold">Weight:</span> 55 Kg
          </p>
          <p>
            <span className="font-semibold">Meal Feq:</span> 4-5/D
          </p>
          <p>
            <span className="font-semibold">Doctor:</span> Thanos
          </p>
          <p>
            <span className="font-semibold">Hospital:</span> Ayurveda Hosp.
          </p>
        </div>
      </div>

      {/* Summary Section */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
        <div className="rounded-lg bg-white p-3 shadow">
          <p className="text-lg font-semibold text-green-700">1500 kcal</p>
          <p className="text-gray-600 text-sm">Calories</p>
        </div>
        <div className="rounded-lg bg-white p-3 shadow">
          <p className="text-lg font-semibold text-green-700">60 gm</p>
          <p className="text-gray-600 text-sm">Protein</p>
        </div>
        <div className="rounded-lg bg-white p-3 shadow">
          <p className="text-lg font-semibold text-green-700">Pitta Vata</p>
          <p className="text-gray-600 text-sm">Tridosha</p>
        </div>
        <div className="rounded-lg bg-white p-3 shadow">
          <p className="text-lg font-semibold text-green-700">Easy</p>
          <p className="text-gray-600 text-sm">Digestibility</p>
        </div>
        <div className="rounded-lg bg-white p-3 shadow">
          <p className="text-lg font-semibold text-red-500">❌</p>
          <p className="text-gray-600 text-sm">Sweet Test</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Dishes Data ---------- */
const meals = {
  breakfast: [
    {
      name: "Oatmeal with Berries",
      img: "https://img.freepik.com/free-photo/oatmeal-porridge-with-raspberries-blueberries-almonds-bowl-wooden-table_123827-32361.jpg",
      quantity: "1 bowl",
      calories: "300 kcal",
      rasa: "Sweet",
    },
    {
      name: "Avocado Toast",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFnU_BqfIq5T5qOQir21Wwv-5d5uHSKPNiSQ&s",
      quantity: "2 slices",
      calories: "350 kcal",
      rasa: "Savory",
    },
    {
      name: "Greek Yogurt Parfait",
      img: "https://foolproofliving.com/wp-content/uploads/2017/12/Greek-Yogurt-Parfait-Recipe.jpg",
      quantity: "150 gm",
      calories: "250 kcal",
      rasa: "Sweet",
    },
  ],
  midMorning: [
    {
      name: "Mixed Nuts",
      img: "https://static.vecteezy.com/system/resources/previews/047/706/308/non_2x/mixed-fruit-nuts-png.png",
      quantity: "30 gm",
      calories: "180 kcal",
      rasa: "Neutral",
    },
    {
      name: "Fruit Salad",
      img: "https://www.hipmamasplace.com/wp-content/uploads/2021/06/199259152_166663622165057_6223652316946896551_n.jpg",
      quantity: "1 bowl",
      calories: "200 kcal",
      rasa: "Sweet",
    },
    {
      name: "Green Smoothie",
      img: "https://www.themediterraneandish.com/wp-content/uploads/2023/07/Mint-Green-Smoothie-WEB-9-500x500.jpg",
      quantity: "250 ml",
      calories: "150 kcal",
      rasa: "Sweet",
    },
  ],
  lunch: [
    {
      name: "Brown Rice & Veg Curry",
      img: "https://www.zojirushi.com/user/images/recipe/54.1.jpg",
      quantity: "1 cup",
      calories: "450 kcal",
      rasa: "Spicy",
    },
    {
      name: "Quinoa Salad",
      img: "https://www.thelastfoodblog.com/wp-content/uploads/2018/04/quinoa-avocado-salad-f_i.jpg",
      quantity: "1 bowl",
      calories: "400 kcal",
      rasa: "Sour",
    },
    {
      name: "Grilled Paneer",
      img: "https://www.tamingtwins.com/wp-content/uploads/2023/11/paneer-tikka-recipe.jpg",
      quantity: "150 gm",
      calories: "300 kcal",
      rasa: "Savory",
    },
  ],
  eveningSnack: [
    {
      name: "Sprouts Chaat",
      img: "https://nutritionhaizaruri.com/wp-content/uploads/2021/09/sprouts-chaat.jpg",
      quantity: "1 bowl",
      calories: "180 kcal",
      rasa: "Tangy",
    },
    {
      name: "Herbal Tea & Crackers",
      img: "https://img.freepik.com/premium-photo/chamomile-tea-cup-with-crackers_90251-176.jpg",
      quantity: "1 cup",
      calories: "120 kcal",
      rasa: "Bitter",
    },
    {
      name: "Apple Slices with Peanut Butter",
      img: "https://cdn-uploads.mealime.com/uploads/recipe/thumbnail/2529/presentation_33a8fcf0-a2f8-4847-9580-5d12d5880290.jpeg",
      quantity: "100 gm",
      calories: "220 kcal",
      rasa: "Sweet",
    },
  ],
  dinner: [
    {
      name: "Vegetable Soup",
      img: "https://theblondcook.com/wp-content/uploads/2023/01/easy-crock-pot-vegetable-soup-2-5.jpg",
      quantity: "1 bowl",
      calories: "180 kcal",
      rasa: "Savory",
    },
    {
      name: "Grilled Salmon",
      img: "https://www.thecookierookie.com/wp-content/uploads/2023/05/featured-grilled-salmon-recipe.jpg",
      quantity: "150 gm",
      calories: "350 kcal",
      rasa: "Spicy",
    },
    {
      name: "Steamed Broccoli & Lentils",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTOoWqchd-F69ACChOWd7OyocpxmxSkp_AbQ&s",
      quantity: "1 cup",
      calories: "300 kcal",
      rasa: "Neutral",
    },
  ],
};

/* ---------- Final Page ---------- */
export default function DietPlanPage() {
  const [generating, setGenerating] = useState(false);
  const [pdfReady, setPdfReady] = useState(false);
  const pdfRef = useRef();

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setPdfReady(true);
    }, 2000);
  };

  const handleDownload = async () => {
    const element = pdfRef.current;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("Diet_Plan.pdf");
  };

  return (
    <div className="min-h-screen bg-green-50 p-6 md:p-10">
      <div className="flex justify-center gap-6 mb-6">
        {!pdfReady ? (
          <button
            onClick={handleGenerate}
            className="rounded-full border border-green-700 px-6 py-2 text-green-700 hover:bg-green-700 hover:text-white transition"
          >
            {generating ? "Generating..." : "Generate Diet Plan"}
          </button>
        ) : (
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 rounded-full border border-green-700 bg-green-700 px-6 py-2 text-white hover:bg-green-800 transition"
          >
            Download PDF
          </button>
        )}
      </div>

      <div className="mx-auto max-w-7xl" ref={pdfRef}>
        <DietHeader />
        <MealSection title="Breakfast" items={meals.breakfast} />
        <MealSection title="Mid-Morning Snack" items={meals.midMorning} />
        <MealSection title="Lunch" items={meals.lunch} />
        <MealSection title="Evening Snack" items={meals.eveningSnack} />
        <MealSection title="Dinner" items={meals.dinner} />
        <LifestyleRow />
      </div>
    </div>
  );
}
