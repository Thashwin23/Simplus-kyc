"use client";
import React, { useState, useEffect } from "react";
import { Button, Input, ConfigProvider, Slider, Select } from "antd";
import { Toaster, toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Calendar, Edit } from "iconsax-react";

// --- MOCK API ---
const clientApi = {
  get: (url) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            success: true,
            data: { nominees: [] },
          },
        });
      }, 800);
    });
  },
  post: (url, data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Saving Nominees...", data);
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

// --- Icons & UI Components ---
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

// --- STEP 2: NOMINEE FORM ---
const NomineeForm = ({
  formData,
  updateData,
  errors,
  handleDobChange,
  availableShare,
}) => {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px] mb-2">
          {formData.id ? "Edit Nominee" : "Add a new Nominee"}
        </h2>
        <p className="text-[14px] text-[#707175]">
          You can allocate up to{" "}
          <span className="font-bold text-[#111B22]">{availableShare}%</span>{" "}
          share to this nominee.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-semibold text-[#454E63]">
          Nominee’s name
        </label>
        <Input
          placeholder="Nominee's fullname"
          size="large"
          value={formData.name}
          onChange={(e) => updateData({ name: e.target.value })}
          status={errors.name ? "error" : ""}
          className="h-[45px] rounded-lg border-[#949494] border-opacity-50"
        />
        <ErrorMsg msg={errors.name} />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-semibold text-[#454E63]">
          Nominee’s Date of Birth
        </label>
        <Input
          placeholder="DD-MM-YYYY"
          size="large"
          value={formData.dob}
          onChange={handleDobChange}
          status={errors.dob ? "error" : ""}
          className="h-[45px] rounded-lg border-[#949494] border-opacity-50"
          suffix={<Calendar size="26" color="#454E63" />}
        />
        <ErrorMsg msg={errors.dob} />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-semibold text-[#454E63]">
          Relationship with nominee
        </label>

        <Select
          placeholder="Select relationship"
          size="large"
          value={formData.relation || undefined}
          onChange={(value) => updateData({ relation: value })}
          status={errors.relation ? "error" : ""}
          className="h-[45px] rounded-lg"
          options={[
            { value: "Father", label: "Father" },
            { value: "Mother", label: "Mother" },
            { value: "Spouse", label: "Spouse" },
            { value: "Brother", label: "Brother" },
            { value: "Sister", label: "Sister" },
            { value: "Son", label: "Son" },
            { value: "Daughter", label: "Daughter" },
            { value: "Guardian", label: "Guardian" },
            { value: "Other", label: "Other" },
          ]}
        />

        <ErrorMsg msg={errors.relation} />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-semibold text-[#454E63]">
          Nominee’s PAN number
        </label>
        <Input
          placeholder="Enter PAN number"
          size="large"
          value={formData.pan}
          onChange={(e) => updateData({ pan: e.target.value.toUpperCase() })}
          className="h-[45px] rounded-lg border-[#949494] border-opacity-50 uppercase"
          maxLength={10}
        />
      </div>

      {/* --- SLIDER SECTION (UPDATED) --- */}
      <div className="flex flex-col gap-2 pt-2">
        <label className="text-[14px] font-semibold text-[#454E63]">
          Add share
        </label>

        <div className="flex items-center gap-4 bg-[#F9F9F9] p-2 px-3 rounded-lg border border-[#EDEDED]">
          {/* Slider Container */}
          <div className="flex-1">
            <Slider
              min={0}
              max={availableShare}
              value={parseInt(formData.share) || 0}
              onChange={(val) => updateData({ share: val })}
              tooltip={{ open: false }}
              // Custom styles to look like Progress Bar
              styles={{
                track: {
                  background: "#324CEA",
                  height: "8px", // Thicker track
                  borderRadius: "4px",
                },
                rail: {
                  background: "#E3E3E3",
                  height: "8px", // Match track height
                  borderRadius: "4px",
                },
                handle: {
                  // borderColor: "#324CEA",
                  // backgroundColor: "white",
                  // width: "18px",
                  // height: "18px",
                  marginTop: "1px",

                  // boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                  // opacity: 1,
                },
              }}
            />
          </div>

          {/* Value Display */}
          <div className="min-w-[60px] text-right mt-1">
            <span className="text-[18px] font-bold text-[#324CEA] leading-none">
              {formData.share || 0}%
            </span>
          </div>
        </div>

        <ErrorMsg msg={errors.share} />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-semibold text-[#454E63]">
          Guardian’s name
        </label>
        <Input
          placeholder="Guardian's fullname"
          size="large"
          value={formData.guardianName}
          onChange={(e) => updateData({ guardianName: e.target.value })}
          className="h-[45px] rounded-lg border-[#949494] border-opacity-50"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-semibold text-[#454E63]">
          Guardian’s PAN number
        </label>
        <Input
          placeholder="Guardian's PAN number"
          size="large"
          value={formData.guardianPan}
          onChange={(e) =>
            updateData({ guardianPan: e.target.value.toUpperCase() })
          }
          className="h-[45px] rounded-lg border-[#949494] border-opacity-50 uppercase"
          maxLength={10}
        />
      </div>
    </div>
  );
};

// --- STEP 1: NOMINEE LIST (Main Page) ---
const NomineeList = ({ nominees, onAddNominee, onEditNominee }) => {
  const totalShare = nominees.reduce(
    (sum, item) => sum + parseInt(item.share || 0),
    0,
  );

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px] mb-2">
          Add your nominee
        </h2>
        <p className="text-[14px] font-medium text-[#707175] leading-[17px]">
          Secure your investments by assigning a nominee.
          <span className="block mt-1 text-xs text-[#111B22] font-semibold bg-gray-100 p-1 w-fit rounded">
            Total Allocated: {totalShare}/100%
          </span>
        </p>
      </div>

      <div className="flex flex-col gap-3 mt-2">
        {nominees.map((nominee) => (
          <div
            key={nominee.id}
            className="flex items-center justify-between p-4 bg-[#F9F9F9] border border-[#EDEDED] rounded-xl"
          >
            <div className="flex flex-col">
              <span className="text-[16px] font-semibold text-[#111B22]">
                {nominee.name}
              </span>
              <span className="text-[12px] text-[#707175]">
                {nominee.relation}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-[16px] font-semibold text-[#00B050]">
                {nominee.share}%
              </span>
              <button
                onClick={() => onEditNominee(nominee)}
                className="p-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition"
              >
                <Edit size={18} color="#454E63" />
              </button>
            </div>
          </div>
        ))}

        {nominees.length < 3 && totalShare < 100 && (
          <button
            onClick={onAddNominee}
            className="flex items-center justify-center gap-2 w-fit px-5 py-3 mt-1 border border-[#111B22] rounded-xl text-[#111B22] font-semibold text-[14px] hover:bg-gray-50 transition"
          >
            <span className="text-xl leading-none mb-[2px]">+</span> Add Nominee
          </button>
        )}

        {totalShare >= 100 && (
          <p className="text-xs text-green-600 mt-2">✓ 100% Share Allocated</p>
        )}
      </div>
    </div>
  );
};

// --- MAIN PAGE CONTROLLER ---
export default function NomineePage() {
  const router = useRouter();
  const [view, setView] = useState("LIST");
  const [loading, setLoading] = useState(false);
  const [nominees, setNominees] = useState([]);

  // Form State
  const [activeFormData, setActiveFormData] = useState({
    id: null,
    name: "",
    dob: "",
    relation: "",
    pan: "",
    share: 0,
    guardianName: "",
    guardianPan: "",
  });
  const [formErrors, setFormErrors] = useState({});

  // --- Load Data ---
  useEffect(() => {
    const fetchNominees = async () => {
      try {
        const res = await clientApi.get("/user/nominees");
        if (res.data && res.data.data && res.data.data.nominees) {
          setNominees(res.data.data.nominees);
        }
      } catch (err) {
        console.error("Failed to fetch nominees", err);
      }
    };
    fetchNominees();
  }, []);

  // --- Logic ---
  const calculateAvailableShare = (currentNomineeId) => {
    const otherNomineesShare = nominees
      .filter((n) => n.id !== currentNomineeId)
      .reduce((sum, n) => sum + parseInt(n.share || 0), 0);
    return 100 - otherNomineesShare;
  };

  const resetForm = () => {
    setActiveFormData({
      id: null,
      name: "",
      dob: "",
      relation: "",
      pan: "",
      share: 0,
      guardianName: "",
      guardianPan: "",
    });
    setFormErrors({});
  };

  const handleAddClick = () => {
    resetForm();
    setView("FORM");
  };

  const handleEditClick = (nominee) => {
    setActiveFormData(nominee);
    setFormErrors({});
    setView("FORM");
  };

  const updateActiveData = (newData) => {
    setActiveFormData((prev) => ({ ...prev, ...newData }));
    setFormErrors((prev) => {
      const newErrors = { ...prev };
      Object.keys(newData).forEach((key) => delete newErrors[key]);
      return newErrors;
    });
  };

  const handleDobChange = (e) => {
    const value = e.target.value;
    let digits = value.replace(/\D/g, "");
    if (digits.length >= 1 && parseInt(digits[0]) > 3) return;
    if (digits.length >= 2) {
      const day = parseInt(digits.slice(0, 2));
      if (day === 0 || day > 31) return;
    }
    if (digits.length >= 3 && parseInt(digits[2]) > 1) return;
    if (digits.length >= 4) {
      const month = parseInt(digits.slice(2, 4));
      if (month === 0 || month > 12) return;
    }
    if (digits.length > 8) digits = digits.slice(0, 8);
    if (digits.length > 2) digits = digits.slice(0, 2) + "-" + digits.slice(2);
    if (digits.length > 5) digits = digits.slice(0, 5) + "-" + digits.slice(5);
    updateActiveData({ dob: digits });
  };

  const handleSaveNomineeLocally = () => {
    const newErrors = {};
    if (!activeFormData.name.trim())
      newErrors.name = "Nominee name is required";
    if (!activeFormData.dob.trim() || activeFormData.dob.length < 10)
      newErrors.dob = "Valid DOB is required";
    if (!activeFormData.relation.trim())
      newErrors.relation = "Relationship is required";
    if (!activeFormData.share || activeFormData.share <= 0)
      newErrors.share = "Share % is required";

    const limit = calculateAvailableShare(activeFormData.id);
    if (parseInt(activeFormData.share) > limit) {
      newErrors.share = `Share cannot exceed ${limit}%`;
    }

    if (Object.keys(newErrors).length > 0) {
      setFormErrors(newErrors);
      toast.error("Please fill required fields");
      return;
    }

    if (activeFormData.id) {
      setNominees((prev) =>
        prev.map((item) =>
          item.id === activeFormData.id ? activeFormData : item,
        ),
      );
    } else {
      setNominees((prev) => [
        ...prev,
        { ...activeFormData, id: Date.now().toString() },
      ]);
    }
    setView("LIST");
    resetForm();
    toast.success("Nominee saved");
  };

  const handleProceed = async () => {
    setLoading(true);
    try {
      await clientApi.post("/user/nominees", { nominees });
      toast.success("Nominees Saved Successfully!");
      router.push("/bankAccount");
    } catch (err) {
      handleApiError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    router.push("/bankAccount");
  };

  const handleBack = () => {
    if (view === "FORM") {
      setView("LIST");
      resetForm();
    } else {
      router.back();
    }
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
      <div className="flex flex-col h-dvh w-full md:h-auto md:min-h-screen md:items-center md:justify-center bg-white md:bg-[#DDDDDD] font-sans overflow-hidden md:overflow-visible fixed inset-0 md:static">
        <div className="flex flex-col h-full w-full relative md:flex-none md:w-[512px] md:h-[85vh] md:bg-[#F4F4F4] md:rounded-3xl md:shadow-lg md:overflow-hidden">
          {/* HEADER */}
          <div className="shrink-0 z-20 w-full h-[64px] bg-white flex items-center justify-center border-b border-gray-100 md:border-none relative">
            <button
              onClick={handleBack}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 transition"
            >
              <ArrowLeft2 size={24} />
            </button>
            <span className="text-[16px] font-medium text-[#454E63]">
              Nominee
            </span>
          </div>

          {/* SCROLLABLE CONTENT */}
          <div
            id="nominee-scroll-container"
            className="flex-1 overflow-y-auto bg-[#F4F4F4] md:bg-transparent relative"
          >
            <div className="p-4 md:p-8 pb-28 md:pb-8">
              <div className="bg-white rounded-[16px] p-4 md:p-6  min-h-[350px]">
                {view === "LIST" ? (
                  <NomineeList
                    nominees={nominees}
                    onAddNominee={handleAddClick}
                    onEditNominee={handleEditClick}
                  />
                ) : (
                  <NomineeForm
                    formData={activeFormData}
                    updateData={updateActiveData}
                    errors={formErrors}
                    handleDobChange={handleDobChange}
                    availableShare={calculateAvailableShare(activeFormData.id)}
                  />
                )}
              </div>
            </div>
          </div>

          {/* FIXED FOOTER */}
          <div className="shrink-0 w-full bg-white p-4 md:px-6 md:py-6 flex items-center gap-4 z-30 border-t border-gray-100 md:border-none">
            {view === "LIST" ? (
              <div className="flex w-full gap-4">
                <Button
                  onClick={handleSkip}
                  block
                  className="!h-[54px] !text-[18px] font-semibold border-none shadow-none! rounded-xl! !bg-transparent !text-[#111B22] hover:bg-gray-50"
                >
                  Skip
                </Button>
                <Button
                  onClick={handleProceed}
                  loading={loading}
                  block
                  className="!h-[54px] !text-[18px] font-semibold border-none shadow-none! rounded-xl! !bg-[#111B22] !text-[#F9F9F9]"
                >
                  Proceed
                </Button>
              </div>
            ) : (
              <Button
                onClick={handleSaveNomineeLocally}
                block
                className="!h-[54px] !text-[18px] font-semibold! border-none shadow-none! rounded-xl! !bg-[#111B22] !text-[#F9F9F9]"
              >
                Save
              </Button>
            )}
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
}
