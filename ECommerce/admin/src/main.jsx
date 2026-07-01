import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './Layout.jsx'
import AddColor from './pages/color/AddColor.jsx'
import ViewColor from './pages/color/ViewColor.jsx'
import Home from './pages/Home.jsx'
import AddMaterial from './pages/materials/AddMaterial.jsx'
import ViewMaterial from './pages/materials/ViewMaterial.jsx'
import AddParentCategory from './pages/parent category/AddParentCategory.jsx'
import ViewParentCategory from './pages/parent category/ViewParentCategory.jsx'
import AddSubCategory from './pages/subcategory/AddSubCategory.jsx'
import ViewSubCategory from './pages/subcategory/ViewSubCategory.jsx'
import AddSubSubCategory from './pages/sub sub category/AddSubSubCategory.jsx'
import ViewSubSubCategory from './pages/sub sub category/ViewSubSubCategory.jsx'
import 'flowbite';
import AddProducts from './pages/products/AddProducts.jsx'
import ViewProducts from './pages/products/ViewProducts.jsx'
import AddWhyChoose from './pages/whychooseus/AddWhyChoose.jsx'
import ViewWhyChoose from './pages/whychooseus/ViewWhyChoose.jsx'
import UpdateColor from './pages/color/UpdateColor.jsx'
import UpdateMaterial from './pages/materials/UpdateMaterial.jsx'
import MainProfile from './pages/MainProfile.jsx'
import Context from './contextwork/Context.jsx'
import UpdateParentCategory from './pages/parent category/UpdateParentCategory.jsx'
import UpdateSub from './pages/subcategory/UpdateSub.jsx'
import UpdateSubSubCategory from './pages/sub sub category/UpdateSubSubCategory.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>

    <BrowserRouter>

      <Context>

        <Routes>
          <Route path="/" element={<App />} />

          <Route path="/dashboard" element={<Layout />} >
            <Route index element={<Home />} />
            <Route path='profile' element={<MainProfile />} />

            <Route path='color'>
              <Route path='AddColor' element={<AddColor />} />
              <Route path='ViewColor' element={<ViewColor />} />
              <Route path='UpdateColor/:id' element={<UpdateColor />} />

            </Route>

            <Route path='materials'>
              <Route path='AddMaterial' element={<AddMaterial />} />
              <Route path='ViewMaterial' element={<ViewMaterial />} />
              <Route path='UpdateMaterial/:id' element={<UpdateMaterial />} />
            </Route>

            <Route path='parentcategory'>
              <Route path='AddParentCategory' element={<AddParentCategory />} />
              <Route path='ViewParentCategory' element={<ViewParentCategory />} />
              <Route path='UpdateParent/:id' element={<UpdateParentCategory />} />

            </Route>

            <Route path='subcategory'>
              <Route path='AddSubCategory' element={<AddSubCategory />} />
              <Route path='ViewSubCategory' element={<ViewSubCategory />} />
              <Route path='UpdateSub/:id' element={<UpdateSub />} />

            </Route>

            <Route path='subsubcategory'>
              <Route path='AddSubSubCategory' element={<AddSubSubCategory />} />
              <Route path='ViewSubSubCategory' element={<ViewSubSubCategory />} />
              <Route path='UpdateSubSub/:id' element={<UpdateSubSubCategory />} />

            </Route>

            <Route path='products'>
              <Route path='AddProducts' element={<AddProducts />} />
              <Route path='ViewProducts' element={<ViewProducts />} />
            </Route>

            <Route path='whychooseus'>
              <Route path='AddWhyChoose' element={<AddWhyChoose />} />
              <Route path='ViewWhyChoose' element={<ViewWhyChoose />} />
            </Route>

          </Route>


        </Routes>

      </Context>


    </BrowserRouter>


  </StrictMode>,
);





