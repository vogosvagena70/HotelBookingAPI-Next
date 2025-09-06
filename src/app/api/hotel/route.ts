import { NextResponse } from "next/server";
import axios from "axios";

export async function POST() {
  const url = "https://hotelbedswebappservice-b8grddc8h4guf8hm.southeastasia-01.azurewebsites.net/api/Hotel/HotelSearch";

  const body = {
    checkInDate: "2025-12-01T11:19:01.742Z",
    checkOutDate: "2025-12-05T11:19:01.742Z",
    currency: "USD",
    chainCode: "string",
    hotelCityCode: "OVD",
    hotelCode: "string",
    geoLocation: {
      latitude: "43.378126",
      longitude: "-5.898018",
    },
    roomGuests: [
      {
        noOfAdults: 2,
        noOfChilds: 1,
        childAge: ["6"],
      },
    ],
    nationality: "LB",
    countryCode: "LB",
    rateRange: {
      minRate: "string",
      maxRate: "string",
    },
    isDescriptionCall: true,
    searchInDistance: {
      distance: "string",
      unitOfMeasureCode: "Miles",
      countryCode: "string",
    },
    mealPlan: "AllInclusive",
    hotelCategory: "FirstClassHotels",
    traceId: "string",
    pccRequest: {
      pccCode: "string",
      supplierName: "HotelBeds",
      userName: "00bc2a69a10fe91c03eb45e16609bb50",
      password: "4ecd06dbfc",
      accessCode: "string",
      officeID: "string",
      isProduction: false,
      corporateName: "string",
      corporateId: 0,
    },
  };

  try {
    const res = await axios.post(url, body, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return NextResponse.json(res.data);
  } catch (error: any) {
    console.error("Axios error:", error.message, error.response?.data);
    return NextResponse.json({ error: error.message, details: error.response?.data }, { status: 500 });
  }
}
