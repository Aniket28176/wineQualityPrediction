
import React, { useState } from "react";
import axios from "axios";

const App = () => {
  const [formData, setFormData] = useState({
    fixed_acidity: "",
    volatile_acidity: "",
    citric_acid: "",
    residual_sugar: "",
    chlorides: "",
    free_sulfur_dioxide: "",
    total_sulfur_dioxide: "",
    density: "",
    pH: "",
    sulphates: "",
    alcohol: "",
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setPrediction(null);
    setError("");

    try {
      const inputData = Object.fromEntries(
        Object.entries(formData).map(([key, value]) => [
          key,
          Number(value),
        ])
      );

      const response = await axios.post(
        "/api/predict",
        inputData
      );

      setPrediction(response.data.predicted_quality);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Unable to predict wine quality. Check your backend."
      );
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    ["fixed_acidity", "Fixed Acidity"],
    ["volatile_acidity", "Volatile Acidity"],
    ["citric_acid", "Citric Acid"],
    ["residual_sugar", "Residual Sugar"],
    ["chlorides", "Chlorides"],
    ["free_sulfur_dioxide", "Free Sulfur Dioxide"],
    ["total_sulfur_dioxide", "Total Sulfur Dioxide"],
    ["density", "Density"],
    ["pH", "pH"],
    ["sulphates", "Sulphates"],
    ["alcohol", "Alcohol"],
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white px-5 py-10">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl md:text-4xl font-bold text-center mb-3">
          Wine Quality Prediction
        </h1>

        <p className="text-slate-400 text-center mb-10">
          Enter wine chemical properties to predict its quality.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            {fields.map(([name, label]) => (
              <div key={name}>
                <label className="block text-sm font-medium mb-2 text-slate-300">
                  {label}
                </label>

                <input
                  type="number"
                  step="any"
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  placeholder={`Enter ${label}`}
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-purple-500"
                />
              </div>
            ))}

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-8 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 py-3 rounded-lg font-semibold transition"
          >
            {loading ? "Predicting..." : "Predict Wine Quality"}
          </button>

          {error && (
            <p className="text-red-400 text-center mt-5">
              {error}
            </p>
          )}

          {prediction !== null && (
            <div className="mt-8 bg-slate-800 border border-purple-500 rounded-xl p-6 text-center">
              <h2 className="text-xl font-semibold text-slate-300">
                Predicted Wine Quality
              </h2>

              <p className="text-5xl font-bold text-purple-400 mt-3">
                {prediction}
              </p>

              <p className="text-slate-400 mt-3">
                Quality score out of 10
              </p>
            </div>
          )}

        </form>

        <p className="text-center text-slate-500 text-sm mt-8">
          Powered by Machine Learning and FastAPI
        </p>

      </div>
    </div>
  );
};

export default App;
