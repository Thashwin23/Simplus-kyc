"use client";
import React, { useState, useEffect, useMemo, useRef } from "react";
import { Button, Input, ConfigProvider, message } from "antd";
import { Edit, RouteSquare } from "iconsax-react";
import { Toaster, toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

// --- MOCK API (Replace with your actual imports) ---
// import clientApi from "../helpers/ClientApi";
// import { handleApiError } from "../helpers/ErrorHandling";

const clientApi = {
  get: (url) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulating fetch - Change values to test pre-filling
        resolve({
          data: {
            success: true,
            data: {
              gender: "",
              maritalStatus: "",
              fatherName: "",
              motherName: "",
              pep: "",
              occupation: "",
              sourceOfIncome: "",
              incomeSlab: "",
              countryOfBirth: "",
              locationConfirmed: false,
              latitude: null,
              longitude: null,
            },
          },
        });
      }, 800);
    });
  },
  post: (url, data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Saving Investor Profile...", data);
        resolve({ data: { success: true } });
      }, 800);
    });
  },
};

const handleApiError = (err) => {
  console.error("API Error:", err);
  const msg = err?.response?.data?.message || "Something went wrong";
  toast.error(msg);
};

// --- Icons (Inline SVGs) ---
const ArrowLeft2 = ({ size = 24, color = "#111B22" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M15 19.92L8.47997 13.4C7.70997 12.63 7.70997 11.37 8.47997 10.6L15 4.07996"
      stroke={color}
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const WarningIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="10" stroke="#EF4444" strokeWidth="2" />
    <path d="M12 8V12" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
    <path
      d="M12 16H12.01"
      stroke="#EF4444"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

// --- Components ---

const ErrorMsg = ({ msg }) => {
  if (!msg) return null;
  return (
    <div className="flex items-center gap-1.5 mt-1.5 animate-in slide-in-from-top-1 fade-in duration-200">
      <WarningIcon />
      <span className="text-[#EF4444] text-[12px] font-medium leading-none">
        {msg}
      </span>
    </div>
  );
};

const SelectionTag = ({ label, selected, onClick, className = "" }) => (
  <button
    onClick={onClick}
    className={`
      flex items-center justify-center px-3 py-[10px] md:py-[14px] rounded-lg border transition-all duration-200
      text-sm font-medium leading-[17px]
      ${
        selected
          ? "bg-[#F4F4F4] border-[#111B22] text-[#111B22] font-semibold"
          : "bg-transparent border-[#E3E3E3] text-[#454E63] hover:border-gray-400"
      }
      ${className}
    `}
  >
    {label}
  </button>
);

const PersonalDetails = ({ data, updateData, errors }) => (
  <div className="flex flex-col gap-7 pb-2">
    <div>
      <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px] mb-2">
        Personal details
      </h2>
      <p className="text-[14px] font-medium text-[#707175] leading-[17px]">
        Enter details as per your PAN card for verification.
      </p>
    </div>

    <div className="flex flex-col gap-2">
      <label className="text-[14px] font-semibold text-[#454E63]">Gender</label>
      <div className="flex gap-[6px]">
        {["Male", "Female", "Other"].map((opt) => (
          <SelectionTag
            key={opt}
            label={opt}
            selected={data.gender === opt}
            onClick={() => updateData({ gender: opt })}
            className="min-w-[80px] md:min-w-[108px]"
          />
        ))}
      </div>
      <ErrorMsg msg={errors.gender} />
    </div>

    <div className="flex flex-col gap-2">
      <label className="text-[14px] font-semibold text-[#454E63]">
        Marital status
      </label>
      <div className="flex gap-[6px]">
        {["Unmarried", "Married", "Other"].map((opt) => (
          <SelectionTag
            key={opt}
            label={opt}
            selected={data.maritalStatus === opt}
            onClick={() => updateData({ maritalStatus: opt })}
            className="min-w-[80px] md:min-w-[108px]"
          />
        ))}
      </div>
      <ErrorMsg msg={errors.maritalStatus} />
    </div>

    <div className="flex flex-col gap-2">
      <label className="text-[14px] font-semibold text-[#454E63]">
        Father’s full name
      </label>
      <Input
        placeholder="Full name"
        size="large"
        value={data.fatherName}
        onChange={(e) => updateData({ fatherName: e.target.value })}
        status={errors.fatherName ? "error" : ""}
        className="h-[45px] rounded-lg border-[#949494] border-opacity-50"
      />
      <ErrorMsg msg={errors.fatherName} />
    </div>

    <div className="flex flex-col gap-2">
      <label className="text-[14px] font-semibold text-[#454E63]">
        Mother’s full name
      </label>
      <Input
        placeholder="Mother's name"
        size="large"
        value={data.motherName}
        onChange={(e) => updateData({ motherName: e.target.value })}
        status={errors.motherName ? "error" : ""}
        className="h-[45px] rounded-lg border-[#949494] border-opacity-50"
      />
      <ErrorMsg msg={errors.motherName} />
    </div>

    <div className="flex flex-col gap-2">
      <label className="text-[14px] font-semibold text-[#454E63]">
        Politically Exposed Person
      </label>
      <div className="flex flex-wrap gap-3">
        {["Not Applicable", "PEP Exposed", "PEP Related"].map((opt) => (
          <SelectionTag
            key={opt}
            label={opt}
            selected={data.pep === opt}
            onClick={() => updateData({ pep: opt })}
            className="flex-grow md:flex-grow-0"
          />
        ))}
      </div>
      <ErrorMsg msg={errors.pep} />
    </div>
  </div>
);

const FinancialDetails = ({ data, updateData, errors }) => (
  <div className="flex flex-col gap-7 pb-2">
    <div>
      <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px] mb-2">
        Financial details
      </h2>
      <p className="text-[14px] font-medium text-[#707175] leading-[17px]">
        Select your current occupation or field of work.
      </p>
    </div>

    <div className="flex flex-col gap-2">
      <label className="text-[14px] font-semibold text-[#454E63]">
        Occupation
      </label>
      <div className="flex flex-wrap gap-3">
        {[
          "Business",
          "House Wife",
          "Professional",
          "Private Sector",
          "Government Sector",
          "Retired",
          "Student",
          "Self Employed",
          "Others",
        ].map((opt) => (
          <SelectionTag
            key={opt}
            label={opt}
            selected={data.occupation === opt}
            onClick={() => updateData({ occupation: opt })}
          />
        ))}
      </div>
      <ErrorMsg msg={errors.occupation} />
    </div>

    {/* Source of Income Section */}
    <div className="flex flex-col gap-2">
      <label className="text-[14px] font-semibold text-[#454E63]">
        Source of Income
      </label>
      <div className="flex flex-wrap gap-3">
        {[
          "Salary",
          "Business",
          "Professional",
          "Agriculture",
          "Rent",
          "Investment",
          "Others",
        ].map((opt) => (
          <SelectionTag
            key={opt}
            label={opt}
            selected={data.sourceOfIncome === opt}
            onClick={() => updateData({ sourceOfIncome: opt })}
          />
        ))}
      </div>
      <ErrorMsg msg={errors.sourceOfIncome} />
    </div>

    <div className="flex flex-col gap-2">
      <label className="text-[14px] font-semibold text-[#454E63]">
        Income slab
      </label>
      <div className="flex flex-wrap gap-3">
        {[
          "1 Cr+",
          "25 Lakh+ upto 1 Cr",
          "10 Lakh+ upto 25 Lakh",
          "5 Lakh+ upto 10 Lakh",
          "1 Lakh+ upto 5 Lakh",
          "Below 1 Lakh",
        ].map((opt) => (
          <SelectionTag
            key={opt}
            label={opt}
            selected={data.incomeSlab === opt}
            onClick={() => updateData({ incomeSlab: opt })}
          />
        ))}
      </div>
      <ErrorMsg msg={errors.incomeSlab} />
    </div>
  </div>
);

const GeographicalDetails = ({ data, updateData, errors }) => {
  const [loading, setLoading] = useState(false);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        // Update global state with coordinates and confirmation
        updateData({
          locationConfirmed: true,
          latitude: latitude,
          longitude: longitude,
        });

        setLoading(false);
        toast.success("Location verified successfully!");
      },
      (error) => {
        setLoading(false);
        console.error(error);

        let msg = "Unable to retrieve location.";
        if (error.code === 1)
          msg = "Location permission denied. Please allow access.";
        else if (error.code === 2) msg = "Location unavailable.";
        else if (error.code === 3) msg = "Location request timed out.";

        toast.error(msg);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    );
  };

  return (
    <div className="flex flex-col gap-5 pb-2">
      <div>
        <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px] mb-2">
          Geographical details
        </h2>
        <p className="text-[14px] font-medium text-[#707175] leading-[17px]">
          Enter details as per your PAN card for verification.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-semibold text-[#454E63]">
          Country of birth
        </label>
        <div className="flex gap-[6px]">
          {["Indian", "Other"].map((opt) => (
            <SelectionTag
              key={opt}
              label={opt}
              selected={data.countryOfBirth === opt}
              onClick={() => updateData({ countryOfBirth: opt })}
              className="min-w-[108px]"
            />
          ))}
        </div>
        <ErrorMsg msg={errors.countryOfBirth} />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-semibold text-[#454E63]">
          Confirm current location
        </label>
        <Button
          size="large"
          loading={loading}
          icon={null}
          onClick={handleGetLocation}
          className={`!h-[49px] rounded-lg font-semibold text-[14px] border-none shadow-none ${
            data.locationConfirmed
              ? "!bg-[#D7F1DC] !text-[#38B84F] hover:!bg-[#D7F1DC]"
              : "!bg-[#5A71FF] !text-white hover:!bg-[#4a61ef]"
          }`}
          block
        >
          <span className="flex items-center justify-center gap-2">
            {/* ICON 1 */}
            <span className="w-[28px] flex justify-center">
              <RouteSquare
                variant="Bulk"
                size={28}
                color={data.locationConfirmed ? "#38B84F" : "white"}
              />
            </span>

            {/* TEXT */}
            {loading
              ? "Fetching Location..."
              : data.locationConfirmed
                ? "Location Confirmed"
                : "Use Current Location"}
          </span>
        </Button>

        <ErrorMsg msg={errors.locationConfirmed} />

        {/* Optional: Show coordinates below button if confirmed */}
        {data.locationConfirmed && data.latitude && (
          <p className="text-xs text-gray-500 text-center mt-1">
            Lat: {data.latitude.toFixed(4)}, Long: {data.longitude.toFixed(4)}
          </p>
        )}
      </div>
    </div>
  );
};
// --- Step 4: Review Details ---
const ReviewDetails = ({ data, onEditStep }) => {
  const SectionBlock = ({ title, stepIndex, children }) => (
    <div className="bg-white rounded-[16px] p-4 mb-4 ">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-[18px] font-semibold text-[#32323E]">{title}</h3>
        <button
          onClick={() => onEditStep(stepIndex)}
          className="p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <Edit size={24} color="#454E63" />
        </button>
      </div>
      <div className="flex flex-col">{children}</div>
    </div>
  );

  const DataRow = ({ label, value, isLast }) => (
    <div
      className={`flex flex-col gap-1 ${
        isLast ? "" : "border-b border-[#EBEBF0] pb-3 mb-3"
      }`}
    >
      <span className="text-[14px] font-medium text-[#707175]">{label}</span>
      <span className="text-[16px] font-semibold text-[#454E63]">
        {value || "-"}
      </span>
    </div>
  );

  return (
    <div className="flex flex-col pb-4">
      <div className="mb-6 px-1">
        <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px] mb-2">
          Review Details
        </h2>
        <p className="text-[14px] font-medium text-[#707175] leading-[17px]">
          Take a moment to verify your details. Once submitted, these will be
          used for verification.
        </p>
      </div>

      <SectionBlock title="Personal Info" stepIndex={1}>
        <DataRow label="Name" value="Michael Scott" />
        <DataRow label="Date of Birth" value="25/11/1999" />
        <DataRow label="Gender" value={data.gender} />
        <DataRow label="Marital Status" value={data.maritalStatus} />
        <DataRow label="Father's Name" value={data.fatherName} />
        <DataRow label="Mother's Name" value={data.motherName} />
        <DataRow label="PEP Status" value={data.pep} isLast={true} />
      </SectionBlock>

      <SectionBlock title="Financial Info" stepIndex={2}>
        <DataRow label="Occupation" value={data.occupation} />
        <DataRow label="Source of Income" value={data.sourceOfIncome} />
        <DataRow label="Income Slab" value={data.incomeSlab} isLast={true} />
      </SectionBlock>

      <SectionBlock title="Geographical Info" stepIndex={3}>
        <DataRow label="Country of Birth" value={data.countryOfBirth} />
        <DataRow
          label="Current Location"
          value={
            data.locationConfirmed && data.latitude && data.longitude
              ? `${data.latitude.toFixed(4)}° N, ${data.longitude.toFixed(
                  4,
                )}° E`
              : "Not captured"
          }
          isLast={true}
        />
      </SectionBlock>
    </div>
  );
};

// --- LOGIC HELPER: Check Validity of Specific Steps ---
const checkStepValidity = (stepToCheck, data) => {
  if (!data) return false;
  switch (stepToCheck) {
    case 1:
      // Personal Details
      return !!(
        data.gender &&
        data.maritalStatus &&
        data.fatherName &&
        data.motherName &&
        data.pep
      );
    case 2:
      // Financial Details
      return !!(data.occupation && data.sourceOfIncome && data.incomeSlab);
    case 3:
      // Geographical Details
      return !!(data.countryOfBirth && data.locationConfirmed);
    default:
      return true;
  }
};

// --- LOGIC HELPER: Calculate Step based on Data ---
const calculateInitialStep = (data) => {
  if (!checkStepValidity(1, data)) return 1;
  if (!checkStepValidity(2, data)) return 2;
  if (!checkStepValidity(3, data)) return 3;
  // If steps 1, 2, and 3 are valid, go to Review (Step 4)
  return 4;
};

// --- Main Controller ---
export default function InvestorProfile() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const totalSteps = 4;
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    gender: "",
    maritalStatus: "",
    fatherName: "",
    motherName: "",
    pep: "",
    occupation: "",
    sourceOfIncome: "",
    incomeSlab: "",
    countryOfBirth: "",
    locationConfirmed: false,
    latitude: null,
    longitude: null,
  });

  // --- 1. LOAD FROM API ON MOUNT & CALCULATE STEP ---
  useEffect(() => {
    const fetchInvestorData = async () => {
      try {
        // Try to fetch from API first
        const res = await clientApi.get("/user/investor-profile");
        if (res.data && res.data.data) {
          const apiData = res.data.data;
          // Update State
          setFormData((prev) => ({ ...prev, ...apiData }));
          // Dynamic Step Calculation
          const calculatedStep = calculateInitialStep(apiData);
          setStep(calculatedStep);
        } else {
          loadFromLocalStorage();
        }
      } catch (err) {
        console.error("Failed to fetch data, falling back to local", err);
        loadFromLocalStorage();
      }
    };

    const loadFromLocalStorage = () => {
      if (typeof window !== "undefined") {
        const savedData = localStorage.getItem("investor_formData");
        if (savedData) {
          try {
            const parsed = JSON.parse(savedData);
            setFormData(parsed);
            const calculatedStep = calculateInitialStep(parsed);
            setStep(calculatedStep);
          } catch (e) {
            console.error("Failed to parse saved form data", e);
          }
        }
      }
    };

    fetchInvestorData();
  }, []);

  // --- 2. PERSISTENCE: SAVE TO LOCAL STORAGE ON CHANGE ---
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("investor_formData", JSON.stringify(formData));
    }
  }, [formData]);

  const updateFormData = (newData) => {
    setFormData((prev) => ({ ...prev, ...newData }));
    setErrors((prev) => {
      const newErrors = { ...prev };
      Object.keys(newData).forEach((key) => delete newErrors[key]);
      return newErrors;
    });
  };

  const validateCurrentStep = () => {
    const newErrors = {};
    let isValid = true;

    switch (step) {
      case 1:
        if (!formData.gender) newErrors.gender = "Gender is required";
        if (!formData.maritalStatus)
          newErrors.maritalStatus = "Marital status is required";
        if (!formData.fatherName)
          newErrors.fatherName = "Father's name is required";
        if (!formData.motherName)
          newErrors.motherName = "Mother's name is required";
        if (!formData.pep) newErrors.pep = "PEP selection is required";
        break;
      case 2:
        if (!formData.occupation)
          newErrors.occupation = "Occupation is required";
        if (!formData.sourceOfIncome)
          newErrors.sourceOfIncome = "Source of Income is required";
        if (!formData.incomeSlab)
          newErrors.incomeSlab = "Income slab is required";
        break;
      case 3:
        if (!formData.countryOfBirth)
          newErrors.countryOfBirth = "Country is required";
        if (!formData.locationConfirmed)
          newErrors.locationConfirmed = "Location confirmation required";
        break;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      isValid = false;
    }

    return isValid;
  };

  // --- CHECK IF ALL STEPS ARE FILLED (For "Continue" Logic) ---
  const isAllStepsFilled = useMemo(() => {
    return (
      checkStepValidity(1, formData) &&
      checkStepValidity(2, formData) &&
      checkStepValidity(3, formData)
    );
  }, [formData]);

  const isCurrentStepValid = useMemo(() => {
    return checkStepValidity(step, formData);
  }, [step, formData]);

  const handleNext = async () => {
    // 1. Validate the specific errors for the current screen
    if (!validateCurrentStep()) {
      toast.error("Please fill all required details");
      return;
    }

    try {
      setLoading(true);

      // 2. Save Data (Full Payload)
      const res = await clientApi.post("/user/investor-update", formData);

      // 3. Navigation Logic
      if (step === totalSteps) {
        // We are on Review Step (4), so Submit
        toast.success("Investor Profile Updated!");
        localStorage.removeItem("investor_formData");
        router.push("/nominee");
      } else {
        // We are on steps 1, 2, or 3
        // Logic: If EVERYTHING is filled (even future steps), jump to Review (4)
        // Otherwise, go to next step
        if (isAllStepsFilled) {
          setStep(4); // Jump to Review
        } else {
          setStep(step + 1); // Go to next step
        }

        const contentDiv = document.getElementById("investor-scroll-container");
        if (contentDiv) contentDiv.scrollTop = 0;
        window.scrollTo(0, 0);
      }
    } catch (err) {
      handleApiError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      setErrors({});
    }
  };

  const progressPercent = (step / totalSteps) * 100;

  // --- Button Text Logic ---
  const getButtonText = () => {
    if (step === totalSteps) return "Submit";
    if (isAllStepsFilled) return "Continue";
    return "Next";
  };

  return (
    <ConfigProvider
      theme={{
        token: { colorPrimary: "#111B22", fontFamily: "inherit" },
        components: {
          Input: {
            activeBorderColor: "#111B22",
            hoverBorderColor: "#111B22",
            errorHoverBorderColor: "#EF4444",
            errorBorderColor: "#EF4444",
          },
          Button: {
            colorPrimary: "#111B22",
            borderRadius: 12,
            controlHeight: 42,
          },
        },
      }}
    >
      {/* MAIN CONTAINER */}
      <div className="flex flex-col h-dvh w-full md:h-auto md:min-h-screen md:items-center md:justify-center bg-white md:bg-[#DDDDDD] font-sans overflow-hidden md:overflow-visible fixed inset-0 md:static">
        {/* CARD CONTAINER */}
        <div className="flex flex-col h-full w-full relative  md:flex-none md:w-[512px] md:h-[85vh] md:bg-[#F4F4F4] md:rounded-3xl md:shadow-lg md:overflow-hidden">
          {/* HEADER */}
          <div className="shrink-0 z-20 w-full h-[64px] bg-white flex items-center justify-center border-b border-gray-100 md:border-none relative">
            <div className="absolute bottom-0 left-0 h-1 bg-[#F6F7F8] w-full">
              <div
                className="h-full bg-[#324CEA] transition-all duration-500 ease-in-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <button
              onClick={handleBack}
              className={`absolute left-6 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 transition ${
                step === 1 ? "invisible" : ""
              }`}
            >
              <ArrowLeft2 size={24} />
            </button>
            <span className="text-[16px] font-medium text-[#454E63]">
              Investor Profile
            </span>
          </div>

          {/* SCROLLABLE CONTENT */}
          <div
            id="investor-scroll-container"
            className="flex-1 overflow-y-auto bg-[#F4F4F4] md:bg-transparent relative"
          >
            <div className="p-4 md:p-8">
              {/* Step 4 (Review) uses separate cards, Steps 1-3 use a single white wrapper */}
              {step === 4 ? (
                <ReviewDetails data={formData} onEditStep={setStep} />
              ) : (
                <div className="bg-white rounded-[16px] p-4 md:p-6  min-h-[300px]">
                  {step === 1 && (
                    <PersonalDetails
                      data={formData}
                      updateData={updateFormData}
                      errors={errors}
                    />
                  )}
                  {step === 2 && (
                    <FinancialDetails
                      data={formData}
                      updateData={updateFormData}
                      errors={errors}
                    />
                  )}
                  {step === 3 && (
                    <GeographicalDetails
                      data={formData}
                      updateData={updateFormData}
                      errors={errors}
                    />
                  )}
                </div>
              )}
            </div>
          </div>

          {/* FIXED FOOTER */}
          <div className="shrink-0 w-full bg-white p-4 md:px-6 md:py-6 flex justify-center items-center z-30">
            <Button
              onClick={handleNext}
              loading={loading}
              block
              className={`!h-[54px] !text-[20px] font-semibold border-none shadow-none rounded-xl ${
                isCurrentStepValid
                  ? "!bg-[#111B22] !text-[#F9F9F9]"
                  : "!bg-[#E3E3E3] !text-white  hover:!bg-[#E3E3E3] hover:text-gray-400"
              }`}
            >
              {getButtonText()}
            </Button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        #investor-scroll-container::-webkit-scrollbar {
          display: none;
        }
        #investor-scroll-container {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </ConfigProvider>
  );
}
