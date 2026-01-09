"use client";
import React, { useState, useEffect, useMemo } from "react";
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

const LocationIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 19.5C12 19.5 5 13.5 5 9C5 5.13401 8.13401 2 12 2C15.866 2 19 5.13401 19 9C19 13.5 12 19.5 12 19.5Z"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="9" r="3" fill="white" />
  </svg>
);

// --- Components ---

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

const PersonalDetails = ({ data, updateData }) => (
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
        className="h-[45px] rounded-lg border-[#949494] border-opacity-50"
      />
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
        className="h-[45px] rounded-lg border-[#949494] border-opacity-50"
      />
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
    </div>
  </div>
);

const FinancialDetails = ({ data, updateData }) => (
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
    </div>
  </div>
);

const GeographicalDetails = ({ data, updateData }) => (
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
    </div>

    <div className="flex flex-col gap-2">
      <label className="text-[14px] font-semibold text-[#454E63]">
        Confirm current location
      </label>
      <Button
        type="primary"
        icon={<LocationIcon />}
        size="large"
        onClick={() => updateData({ locationConfirmed: true })}
        // [Fixed] Use ! at start for important
        className="!h-[49px] rounded-lg !bg-[#5A71FF] text-white font-semibold text-[14px] border-none hover:!bg-[#4a61ef]"
        block
      >
        {data.locationConfirmed ? "Location Confirmed" : "Use Current Location"}
      </Button>
    </div>
  </div>
);

const DocumentVerification = ({ data, updateData }) => {
  const UploadBox = ({ label, valueKey, description }) => (
    <div className="flex flex-col gap-2">
      {data[valueKey] ? (
        <div className="flex items-center justify-between p-3 bg-[#EFEFEF] rounded-lg border border-transparent">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="text-[#324CEA]">📄</span>
            <div className="flex flex-col">
              <span className="text-[12px] font-semibold text-[#454E63] truncate max-w-[150px]">
                {data[valueKey].name || "Document.pdf"}
              </span>
              <span className="text-[10px] text-[#707175]">Uploaded</span>
            </div>
          </div>
          <button
            onClick={() => updateData({ [valueKey]: null })}
            className="text-red-500 text-xs font-bold"
          >
            Remove
          </button>
        </div>
      ) : (
        <div
          className="flex flex-col items-center justify-center p-5 bg-[#F7F7F7] border border-dashed border-[#111B22] rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
          onClick={() => {
            setTimeout(() => {
              updateData({ [valueKey]: { name: `scanned_${valueKey}.pdf` } });
              message.success(`${label} uploaded`);
            }, 500);
          }}
        >
          <UploadIcon />
          <p className="mt-3 text-[12px] font-medium text-[#707175] text-center max-w-[280px]">
            {description ||
              "Choose a pdf or image file from your device to upload. Max allowed size 15MB."}
          </p>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex flex-col gap-7 pb-2">
      <div>
        <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px] mb-2">
          Document verification
        </h2>
        <p className="text-[14px] font-medium text-[#707175] leading-[17px]">
          Please provide your Aadhaar number and signature
        </p>
      </div>

      <div>
        <label className="text-[20px] font-semibold text-[#454E63] block mb-1">
          PAN card
        </label>
        <p className="text-[14px] text-[#707175] mb-4">
          Scan or upload a photo of your PAN card
        </p>
        <UploadBox label="PAN Card" valueKey="panCard" />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-semibold text-[#454E63]">
          Verify address with digilocker
        </label>
        <Button
          type="primary"
          size="large"
          // [Fixed] Use ! at start for important
          className="!h-[49px] rounded-lg !bg-[#5A71FF] text-white font-semibold text-[14px] border-none hover:!bg-[#4a61ef]"
          block
          onClick={() => updateData({ digilockerVerified: true })}
        >
          {data.digilockerVerified
            ? "Verified with DigiLocker ✅"
            : "Verify address with DigiLocker"}
        </Button>
      </div>

      <div>
        <label className="text-[14px] font-semibold text-[#32323E] block mb-2">
          Your Signature
        </label>
        <UploadBox label="Signature" valueKey="signature" />
      </div>

      <div>
        <label className="text-[14px] font-semibold text-[#32323E] block mb-2">
          Your passport size photo
        </label>
        <UploadBox label="Photo" valueKey="photo" />
      </div>
    </div>
  );
};

// --- Updated Review Details with better separation ---
const ReviewDetails = ({ data, onEditStep }) => {
  // A helper component to create visual separation blocks
  const SectionBlock = ({ title, stepIndex, children }) => (
    <div className="bg-white border border-[#EBEBF0] rounded-xl p-4 mb-6 shadow-sm">
      <div className="flex justify-between items-center mb-4 border-b border-[#F0F0F0] pb-2">
        <h3 className="text-[16px] font-bold text-[#32323E]">{title}</h3>
        <button
          onClick={() => onEditStep(stepIndex)}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <EditIcon size={20} />
        </button>
      </div>
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );

  const DataRow = ({ label, value }) => (
    <div className="flex flex-col gap-1">
      <span className="text-[14px] font-medium text-[#707175]">{label}</span>
      <span className="text-[16px] font-semibold text-[#454E63]">
        {value || "-"}
      </span>
    </div>
  );

  return (
    <div className="flex flex-col pb-2">
      <div className="mb-8">
        <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px] mb-2">
          Personal Details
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
        <DataRow label="PEP Status" value={data.pep} />
      </SectionBlock>

      <SectionBlock title="Financial Info" stepIndex={2}>
        <DataRow label="Occupation" value={data.occupation} />
        <DataRow label="Income Slab" value={data.incomeSlab} />
      </SectionBlock>

      <SectionBlock title="Geographical Info" stepIndex={3}>
        <DataRow label="Country of Birth" value={data.countryOfBirth} />
        <DataRow
          label="Current Location"
          value={
            data.locationConfirmed ? "12.9716° N, 77.5946° E" : "Not captured"
          }
        />
      </SectionBlock>

      {/* Documents Section Separated */}
      <SectionBlock title="Documents" stepIndex={4}>
        <div className="flex flex-col gap-3">
          {[data.panCard, data.signature, data.photo]
            .filter(Boolean)
            .map((doc, i) => (
              <div
                key={i}
                className="flex items-center justify-between bg-[#F9F9F9] p-3 rounded-lg border border-[#EBEBF0]"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">📄</span>
                  <span className="text-[14px] font-medium text-[#454E63]">
                    {doc.name}
                  </span>
                </div>
                <span className="text-[12px] font-bold text-[#324CEA]">
                  100%
                </span>
              </div>
            ))}
          {![data.panCard, data.signature, data.photo].some(Boolean) && (
            <p className="text-sm text-gray-400 italic">
              No documents uploaded
            </p>
          )}
        </div>
      </SectionBlock>
    </div>
  );
};

export default function KYCFlow() {
  const [step, setStep] = useState(1);
  const totalSteps = 5;
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    gender: "",
    maritalStatus: "",
    fatherName: "",
    motherName: "",
    pep: "",
    occupation: "",
    incomeSlab: "",
    countryOfBirth: "",
    locationConfirmed: false,
    panCard: null,
    digilockerVerified: false,
    signature: null,
    photo: null,
  });

  const updateFormData = (newData) =>
    setFormData((prev) => ({ ...prev, ...newData }));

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
        return formData.occupation && formData.incomeSlab;
      case 3:
        return formData.countryOfBirth && formData.locationConfirmed;
      case 4:
        return (
          formData.digilockerVerified && formData.signature && formData.photo
        );
      case 5:
        return true;
      default:
        return false;
    }
  }, [step, formData]);

  const handleNext = () => {
    if (!isStepValid) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (step < totalSteps) {
        setStep(step + 1);
        // On desktop, scroll content to top.
        const contentDiv = document.getElementById("kyc-scroll-container");
        if (contentDiv) contentDiv.scrollTop = 0;
      } else {
        message.success("KYC Submitted Successfully!");
      }
    }, 800);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const progressPercent = (step / totalSteps) * 100;

  return (
    <ConfigProvider
      theme={{
        token: { colorPrimary: "#111B22", fontFamily: "inherit" },
        components: {
          Input: { activeBorderColor: "#111B22", hoverBorderColor: "#111B22" },
          Button: {
            colorPrimary: "#111B22",
            borderRadius: 12,
            controlHeight: 42,
          },
        },
      }}
    >
      {/* MAIN CONTAINER 
          - On Mobile: fixed inset-0 with h-dvh ensures it takes full viewport height and stays there.
      */}
      <div className="flex flex-col h-dvh w-full md:h-auto md:min-h-screen md:items-center md:justify-center bg-white md:bg-[#DDDDDD] font-sans overflow-hidden md:overflow-visible fixed inset-0 md:static">
        {/* CARD CONTAINER 
            - Flex column layout allows us to pin Header and Footer (shrink-0)
            - Content (flex-1) scrolls in between.
        */}
        <div
          className="
            flex flex-col h-full w-full relative
            md:flex-none md:w-[512px] md:h-[600px] md:bg-[#F4F4F4] md:rounded-3xl md:shadow-lg md:overflow-hidden
        "
        >
          {/* HEADER (Fixed height, shrink-0 to prevent compression) */}
          <div className="shrink-0 z-20 w-full h-[64px] bg-white flex items-center justify-center border-b border-gray-100 md:border-none relative">
            {/* Progress Bar */}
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
            <span className="text-[16px] font-medium text-[#454E63]">KYC</span>
          </div>

          {/* SCROLLABLE CONTENT (Flex-1 takes remaining space) */}
          <div
            id="kyc-scroll-container"
            className="flex-1 overflow-y-auto bg-[#F4F4F4] md:bg-transparent relative"
          >
            <div className="p-4 md:p-8">
              <div className="bg-white rounded-[16px] p-4 md:p-6 shadow-sm min-h-[400px]">
                {step === 1 && (
                  <PersonalDetails
                    data={formData}
                    updateData={updateFormData}
                  />
                )}
                {step === 2 && (
                  <FinancialDetails
                    data={formData}
                    updateData={updateFormData}
                  />
                )}
                {step === 3 && (
                  <GeographicalDetails
                    data={formData}
                    updateData={updateFormData}
                  />
                )}
                {step === 4 && (
                  <DocumentVerification
                    data={formData}
                    updateData={updateFormData}
                  />
                )}
                {step === 5 && (
                  <ReviewDetails data={formData} onEditStep={setStep} />
                )}
              </div>
            </div>
          </div>

          {/* FIXED FOOTER (Shrink-0 prevents it from moving, sits at bottom of flex container) */}
          <div className="shrink-0 w-full bg-white shadow-[0_-5px_56px_rgba(0,0,0,0.11)] p-4 md:px-6 md:py-4 flex justify-center items-center z-30">
            <Button
              type="primary"
              onClick={handleNext}
              loading={loading}
              disabled={!isStepValid}
              block
              // [Fixed] Added !h-[54px] and shadow-none, removed hover shadow
              className={`
                        !h-[54px] text-[16px] font-semibold border-none shadow-none rounded-xl
                        ${
                          isStepValid
                            ? "!bg-[#111B22] text-[#F9F9F9]"
                            : "!bg-[#E3E3E3] text-gray-400 cursor-not-allowed hover:!bg-[#E3E3E3] hover:text-gray-400"
                        }
                    `}
            >
              {step === totalSteps ? "Confirm" : "Next"}
            </Button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        #kyc-scroll-container::-webkit-scrollbar {
          display: none;
        }
        #kyc-scroll-container {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </ConfigProvider>
  );
}
