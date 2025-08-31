import React from "react";
import "./Dashboard.css";
import { useEffect, useRef } from "react";
import * as echarts from "echarts";

export const Dashboard = () => {
  const chartRef = useRef(null);
  const LineChartRef = useRef(null);
  const PieChartRef = useRef(null);
  const CountryChartRef = useRef(null);

// code for vehicle by makes chart start here 
  useEffect(() => {
    const chart = echarts.init(chartRef.current);

    const option = {
      xAxis: {
        type: "category",
        data: ["TESLA", "NISSAN", "CHEVROLET", "BMW", "FORD", "AUDI", "KIA"],
      },
      yAxis: {
        type: "value",
      },
      series: [
        {
          data: [10000, 20000, 30000, 40000, 50000, 60000, 70000],
          type: "bar",
          itemStyle: {
            color: "#3b82f6", // Tailwind blue-500
          },
        },
      ],
    };

    chart.setOption(option);

    // resize on window resize
    const handleResize = () => chart.resize();
    window.addEventListener("resize", handleResize);

    return () => {
      chart.dispose();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

//   for Vehicle by year start here 
  useEffect(() => {
    const chart = echarts.init(LineChartRef.current);

    const option = {
      xAxis: {
        type: "category",
        data: ["2019","2020", "2021", "2022", "2023", "2024", "2025",],
      },
      yAxis: {
        type: "value",
      },
      series: [
        {
          data: [2000, 3010, 2013, 1021, 5280, 7104, 1047],
          type: "line",
          itemStyle: {
            color: "#3b82f6", // Tailwind blue-500
          },
        },
      ],
    };

    chart.setOption(option);

    // resize on window resize
    const handleLineResize = () => chart.resize();
    window.addEventListener("resize", handleLineResize);

    return () => {
      chart.dispose();
      window.removeEventListener("resize", handleLineResize);
    };
  }, []);


//    EV type distribution start here 
   useEffect(() => {
    const chart = echarts.init(PieChartRef.current);

    const option = {
      tooltip: {
        trigger: "item",
      },
      legend: {
        top: "5%",
        left: "center",
      },
      series: [
        {
          name: "Access From",
          type: "pie",
          radius: ["40%", "70%"], // donut chart
          avoidLabelOverlap: false,
          label: {
            show: false,
            position: "center",
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 24,
              fontWeight: "bold",
            },
          },
          labelLine: {
            show: false,
          },
          data: [
            { value: 1048, name: "Battery Electric Vehicle(BEV)" },
            { value: 580, name: "Plug-in-Hybrid (PHEV)" },
          ],
        },
      ],
    };

    chart.setOption(option);

    // Resize chart on window resize
    const handlePieResize = () => chart.resize();
    window.addEventListener("resize", handlePieResize);

    return () => {
      chart.dispose();
      window.removeEventListener("resize", handlePieResize);
    };
  }, []);

//   for country type distribution chart start here 
   useEffect(() => {
    const chart = echarts.init(CountryChartRef.current);

    const option = {
      tooltip: {
        trigger: "item",
      },
      legend: {
        top: "5%",
        left: "center",
      },
      series: [
        {
          name: "Access From",
          type: "pie",
          radius: ["40%", "70%"], // donut chart
          avoidLabelOverlap: false,
          label: {
            show: false,
            position: "center",
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 24,
              fontWeight: "bold",
            },
          },
          labelLine: {
            show: false,
          },
          data: [
            { value: 100201, name: "King" },
            { value: 201540, name: "Snohomish" },
            { value: 350120, name: "Kitsap" },
            { value: 102102, name: "Thurston" },
            { value: 201201, name: "Yamika" },
            { value: 301230, name: "Island" },
            { value: 201201, name: "Grant" },
          ],
        },
      ],
    };

    chart.setOption(option);

    // Resize chart on window resize
    const handleCountryResize = () => chart.resize();
    window.addEventListener("resize", handleCountryResize);

    return () => {
      chart.dispose();
      window.removeEventListener("resize", handleCountryResize);
    };
  }, []);



  return (
    <>
      <div className="main-box p-6 bg-gray-50 min-h-screen">
        {/* Header */}
        <div className="heading-box flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold">EV Analytics Dashboard</h1>
          <input
            type="text"
            name="search"
            placeholder="Search here"
            className="border rounded-lg px-3 py-2 w-64 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Stats Boxes */}
        <div className="Box_2">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl shadow p-4 text-start">
              <p className="text-gray-600">Total Vehicles</p>
              <h2 className="text-2xl font-bold">50,000</h2>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl shadow p-4 text-start">
              <p className="text-gray-600">Unique Makes</p>
              <h2 className="text-2xl font-bold">35</h2>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl shadow p-4 text-start">
              <p className="text-gray-600">Unique Models</p>
              <h2 className="text-2xl font-bold">120</h2>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-2xl shadow p-4 text-start">
              <p className="text-gray-600">Avg Range</p>
              <h2 className="text-2xl font-bold">
                250 <span className="text-sm text-gray-500">miles</span>
              </h2>
            </div>
          </div>
        </div>

        <div className="Box-3">
          <div className="chartBox">
            
            <div className="bg-white rounded-2xl shadow p-4">
              <h3 className="mb-4 font-semibold">Vehicle by Make</h3>
              <div ref={chartRef} style={{ width: "100%", height: "300px" }} />
            </div>

            <div className="bg-white rounded-2xl shadow p-4">
              <h3 className="mb-4 font-semibold">Vehicle by Year</h3>
              <div
                ref={LineChartRef}
                style={{ width: "100%", height: "300px" }}
              />
            </div>
             <div className="bg-white rounded-2xl shadow p-4">
              <h3 className="mb-4 font-semibold">EV Type Distribution</h3>
              <div
                ref={PieChartRef}
                style={{ width: "100%", height: "300px" }}
              />
            </div>

            <div className="bg-white rounded-2xl shadow p-4">
              <h3 className="mb-4 font-semibold">Vehicle By Country</h3>
              <div
                ref={CountryChartRef}
                style={{ width: "100%", height: "300px" }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
