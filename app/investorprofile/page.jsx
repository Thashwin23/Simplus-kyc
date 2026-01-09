"use client";
import React, { useState, useEffect, useMemo, useRef } from "react";
import { Button, Input, ConfigProvider, message } from "antd";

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

const EditIcon = ({ size = 22, color = "#454E63" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M13.26 3.59997L5.04997 12.29C4.73997 12.62 4.43997 13.27 4.37997 13.72L4.00997 16.96C3.87997 18.13 4.71997 18.93 5.87997 18.73L9.09997 18.18C9.54997 18.1 10.18 17.77 10.49 17.43L18.7 8.73997C20.12 7.23997 20.76 5.52997 18.55 3.43997C16.35 1.36997 14.68 2.09997 13.26 3.59997Z"
      stroke={color}
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11.89 5.05005C12.32 7.81005 14.56 9.92005 17.3 10.2"
      stroke={color}
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3 22H21"
      stroke={color}
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const UploadIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9 17V11L7 13"
      stroke="#292D32"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9 11L11 13"
      stroke="#292D32"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22 10V15C22 20 20 22 15 22H9C4 22 2 20 2 15V9C2 4 4 2 9 2H14"
      stroke="#292D32"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22 10H18C15 10 14 9 14 6V2L22 10Z"
      stroke="#292D32"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const RouteSquareIcon = ({ size = 24, color = "white" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z"
      fill={color}
      opacity="0.4"
    />
    <path
      d="M12 18.75C12.41 18.75 12.75 18.41 12.75 18V13.25H17.5C17.91 13.25 18.25 12.91 18.25 12.5C18.25 12.09 17.91 11.75 17.5 11.75H12.75V7C12.75 6.59 12.41 6.25 12 6.25C11.59 6.25 11.25 6.59 11.25 7V11.75H6.5C6.09 11.75 5.75 12.09 5.75 12.5C5.75 12.91 6.09 13.25 6.5 13.25H11.25V18C11.25 18.41 11.59 18.75 12 18.75Z"
      fill={color}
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

const GeographicalDetails = ({ data, updateData, errors }) => (
  <div className="flex flex-col gap-7 pb-2">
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
        icon={<RouteSquareIcon color="white" />}
        size="large"
        onClick={() => updateData({ locationConfirmed: true })}
        className="!h-[49px] rounded-lg !bg-[#5A71FF] !text-white font-semibold text-[14px] border-none hover:!bg-[#4a61ef] shadow-none"
        block
      >
        {data.locationConfirmed ? "Location Confirmed" : "Use Current Location"}
      </Button>
      <ErrorMsg msg={errors.locationConfirmed} />
    </div>
  </div>
);

// --- Step 4: Review Details ---
const ReviewDetails = ({ data, onEditStep }) => {
  const SectionBlock = ({ title, stepIndex, children }) => (
    <div className="bg-white rounded-[16px] p-4 mb-4 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-[16px] font-semibold text-[#32323E]">{title}</h3>
        <button
          onClick={() => onEditStep(stepIndex)}
          className="p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <EditIcon size={20} />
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
            data.locationConfirmed ? "12.9716° N, 77.5946° E" : "Not captured"
          }
          isLast={true}
        />
      </SectionBlock>
    </div>
  );
};

// --- Main Controller ---
export default function InvestorProfile() {
  const [step, setStep] = useState(1);
  const totalSteps = 4; // Reduced to 4 since we removed Documents page
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    gender: "",
    maritalStatus: "",
    fatherName: "",
    motherName: "",
    pep: "",
    occupation: "",
    sourceOfIncome: "", // Added new field
    incomeSlab: "",
    countryOfBirth: "",
    locationConfirmed: false,
  });

  const updateFormData = (newData) => {
    setFormData((prev) => ({ ...prev, ...newData }));
    setErrors((prev) => {
      const newErrors = { ...prev };
      Object.keys(newData).forEach((key) => delete newErrors[key]);
      return newErrors;
    });
  };

  const validateStep = () => {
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

  const isStepValid = useMemo(() => {
    switch (step) {
      case 1:
        return (
          formData.gender &&
          formData.maritalStatus &&
          formData.fatherName &&
          formData.motherName &&
          formData.pep
        );
      case 2:
        return (
          formData.occupation && formData.sourceOfIncome && formData.incomeSlab
        );
      case 3:
        return formData.countryOfBirth && formData.locationConfirmed;
      case 4:
        return true; // Review step is always valid if we got here
      default:
        return false;
    }
  }, [step, formData]);

  const handleNext = () => {
    if (!validateStep()) {
      message.error("Please fill all required details");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (step < totalSteps) {
        setStep(step + 1);
        const contentDiv = document.getElementById("investor-scroll-container");
        if (contentDiv) contentDiv.scrollTop = 0;
        window.scrollTo(0, 0);
      } else {
        message.success("Investor Profile Updated!");
      }
    }, 800);
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      setErrors({});
    }
  };

  const progressPercent = (step / totalSteps) * 100;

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
        <div
          className="
            flex flex-col h-full w-full relative
            md:flex-none md:w-[512px] md:h-[600px] md:bg-[#F4F4F4] md:rounded-3xl md:shadow-lg md:overflow-hidden
        "
        >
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
                <div className="bg-white rounded-[16px] p-4 md:p-6 shadow-sm min-h-[400px]">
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
              className={`
                                    !h-[54px] !text-[20px] font-semibold border-none shadow-none rounded-xl 
                                    ${
                                      isStepValid
                                        ? "!bg-[#111B22] !text-[#F9F9F9]"
                                        : "!bg-[#E3E3E3] !text-white  hover:!bg-[#E3E3E3] hover:text-gray-400"
                                    }
                                `}
            >
              {step === totalSteps ? "Submit" : "Next"}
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
