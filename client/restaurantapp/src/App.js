// src/App.js
import { useState } from "react";
import Navbar from "./components/Navbar";
import RestaurantList from "./components/RestaurantList";
import TopRestaurants from "./components/TopRestaurants";
import Top3Restaurants from "./components/Top3restaurants";

export default function App() {
  const [filters, setFilters] = useState({ from: "", to: "" });
  const [myfilter, setMyfilter] = useState({ from: "", to: "" });
  const [amountFilter, setAmountFilter] = useState({ min: "", max: "" });
  const [hourFilter, setHourFilter] = useState({ fromHour: "", toHour: "" });
  const [view, setView] = useState("list"); 
 
  // help to switch
  const handleDateFilter = (newFilters) => {
    setFilters(newFilters);
    setView("top");
  };

  const handleTop3Filter = (newFilters) => {
    setMyfilter(newFilters);
    setView("top3");
  };

  const handleAmountFilter = (newFilters) => {
    setAmountFilter(newFilters);
    setView("amount");
  };

  const handleHourFilter = (newFilters) => {
    setHourFilter(newFilters);
    setView("hour");
  };


  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="p-6">
        {/* Filters always visible */}
        <RestaurantList
          filters={filters}
          onApply={handleDateFilter}
          onAmount={handleAmountFilter}
          onTop3={handleTop3Filter}
          onHourApply={handleHourFilter}
          view={view}
          amountFilter={amountFilter}
        />
      </div>
    </div>
  );
}
