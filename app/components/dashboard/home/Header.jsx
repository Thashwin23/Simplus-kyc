import { Button } from "antd";
import { Profile } from "iconsax-react";

const DashboardHeader = () => (
  <div className="relative bg-linear-to-r from-[#111B22] to-[#2437b4] rounded-b-3xl  text-white p-5 pb-28">
    <div className="fixed  top-0 right-0">
      <img src="assets/LOGO_B.png" alt="" />
    </div>
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-2xl font-bold">Micheal Scott</h1>
        <p className="text-sm text-gray-300">EDPJD93843</p>
      </div>
      <div className="flex items-center gap-3">
        <Button
          type="text"
          shape="circle"
          icon={<Profile size={32} color="white" />}
          className="text-white bg-white/20"
        />
      </div>
    </div>
  </div>
);

export default DashboardHeader;
