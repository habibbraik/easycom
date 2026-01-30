import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import Carousel from './components/carousel/Carousel.jsx'
import './index.css'
import AddProduct from './routes/addProduct/AddProduct.jsx'
import ProductsAi from './routes/addProduct/productsAi/ProductsAi.jsx'
import AutomationInputs from './routes/automationInputs/AutomationInputs.jsx'
import MainLayout from './routes/layout/mainLayout.jsx'
import Notifications from './routes/notifications/Notifications.jsx'
import Orders from './routes/orders/Orders.jsx'
import PostLink from './routes/postLink/PostLink.jsx'
import ProductsStatics from './routes/productsStatics/ProductsStatics.jsx'
import ProductStaticsPage from './routes/productStaticsPage/ProductStaticsPage.jsx'
import Settings from './routes/settings/Settings.jsx'
import CustomersOpinion from './routes/Statics/customersOpinion/CustomersOpinion.jsx'
import PerformanceByLocation from './routes/Statics/performanceByLocation/PerformanceByLocation.jsx'
import ProductRelatedComplaints from './routes/Statics/productRelatedComplaints/ProductRelatedComplaints.jsx'
import Statics from './routes/Statics/Statics.jsx'
import StoreAi from './routes/storeAi/StoreAi.jsx'
import AddEmployee from './routes/teamCreation/addEmployee/AddEmployee.jsx'
import NoTeam from './routes/teamCreation/noTeam/NoTeam.jsx'
import Role from './routes/teamCreation/role/Role.jsx'
import TeamCreation from './routes/teamCreation/TeamCreation.jsx'
import TeamMembers from './routes/teamCreation/teamMembers/TeamMembers.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path={'/'} element={<MainLayout />} >
          <Route path={'/productsStatics'} element={<ProductsStatics />} />
          <Route path={'/'} element={<Statics />} />
          <Route path={'/statics/customersOpinion'} element={<CustomersOpinion />} />
          <Route path={'/statics/performanceByLocation'} element={<PerformanceByLocation />} />
          <Route path={'/statics/productRelatedComplaints'} element={<ProductRelatedComplaints />} />
          <Route path={'/orders'} element={<Orders />} />
          <Route path={'/teamCreation'} element={<TeamCreation />} />
          <Route path={'/teamCreation/addRole'} element={<Role />} />
          <Route path={'/teamCreation/noTeam'} element={<NoTeam />} />
          <Route path={'/addProduct'} element={<AddProduct />} />
          <Route path={'/carousel'} element={<Carousel />} />
          <Route path={'/notifications'} element={<Notifications />} />
          <Route path={'/productStatics'} element={<ProductStaticsPage />} />
          <Route path={'/addEmployee'} element={<AddEmployee />} />
          <Route path={'/teamMembers'} element={<TeamMembers />} />
          <Route path={'/settings'} element={<Settings />} />
          <Route path={'/productsAi'} element={<ProductsAi />} />
          <Route path={`/addPostLink`} element={<PostLink />} />
          <Route path={`/addAutomation`} element={<AutomationInputs />} />
          <Route path={`/addStoreAi`} element={<StoreAi />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
