import React from "react";
import AdminLayout from "../../component/layout/AdminLayout";
import AllInfoComponent from "../../component/AllinfoComponent/AllInfoComponent";
import AdminDetail from "../../component/AdminDetail/AdminDetail";

const AllInfoPage = () => {
  return (
    <AdminLayout>
      <div className=" w-[81.9%]">
      <AdminDetail />
      <AllInfoComponent />
      </div>
    </AdminLayout>
  );
};

export default AllInfoPage;
