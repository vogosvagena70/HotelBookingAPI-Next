"use client";

import { useState } from "react";
import RSfile from "@/app/files/RS.json";

export default function HotelSearchPage() {
  const [hotels, setHotels] = useState<any[]>([]);
  const [checkin, setCheckin] = useState();

  const handleSearch = async () => {
    if (false) {
      setHotels(RSfile.hotels);
    } else {
      try {
        const response = await fetch("/api/hotel", {
          method: "POST",
        });

        const data = await response.json();
        setHotels(data.hotels);
        console.log("Hotel search result:", data);
        console.log("Hotels:", hotels);
        alert(JSON.stringify(data.hotels));
      } catch (err) {
        console.error("Error:", err);
        alert("Something went wrong");
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-4">Hotel Search Test</h1>
      <br></br>
      <label>Check in</label>
      <input type="date"></input>
      <br></br>
      <label>Check out</label>
      <input type="date"></input>
      <br></br>
      <label>City</label>
      <select>
        <option value={123}>Beirut</option>
        <option value={123}>Spain</option>
        <option value={123}>France</option>
      </select>
      <br></br>
      <label>Adults</label>
      <select>
        <option>1</option>
        <option>2</option>
        <option>3</option>
        <option>4</option>
        <option>5</option>
        <option>6</option>
        <option>7</option>
        <option>8</option>
      </select>
      <br></br>
      <label>Rooms</label>
      <select>
        <option>1</option>
        <option>2</option>
        <option>3</option>
      </select>
      <br></br>
      <br></br>
      <button
        onClick={handleSearch}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
      >
        Run Search
      </button>
      {hotels.map((value, i) => (
        <>
          <p key={value.hotelCode}>{value.hotelName}</p>
        </>
      ))}
    </div>
  );
}
