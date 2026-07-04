import React from 'react'
import AdminLayout from '../../component/layout/AdminLayout'
import AlluserComponent from '../../component/AllusersComponent/AlluserComponent'
import EditUser from '../../component/AllusersComponent/EditUser'

const UserPage = () => {
  return (
    <AdminLayout>
        <AlluserComponent/>
    </AdminLayout>
  )
}

export default UserPage