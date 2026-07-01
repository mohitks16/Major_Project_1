import React from "react";
import { FaDroplet } from "react-icons/fa6";
import { LuCircleDot } from "react-icons/lu";



export let Data = [

{
    id:1,
    menuIcon:<FaDroplet />,
    menuName:"Color",
    subMenu:[
        {
            subMenuIcon:<LuCircleDot />,
            subMenuName:"Add Color",
            subMenuLink:"/dashboard/Color/AddColor"
        },
        {
            subMenuIcon:<LuCircleDot />,
            subMenuName:"View Color",
            subMenuLink:"/dashboard/Color/ViewColor"
            
        }

    ]
},

{
    id:2,
    menuIcon:<FaDroplet />,
    menuName:"materials",
    subMenu:[
        {
            subMenuIcon:<LuCircleDot />,
            subMenuName:"Add Material",
            subMenuLink:"/dashboard/materials/AddMaterial"
        },
        {
            subMenuIcon:<LuCircleDot />,
            subMenuName:"View Material",
            subMenuLink:"/dashboard/materials/ViewMaterial"
        }

    ]
},
{
    id:3,
    menuIcon:<FaDroplet />,
    menuName:"parentcategory",
    subMenu:[
        {
            subMenuIcon:<LuCircleDot />,
            subMenuName:"Add Parent Category",
            subMenuLink:"/dashboard/parentcategory/AddParentCategory"
        },
        {
            subMenuIcon:<LuCircleDot />,
            subMenuName:"View Parent Category",
            subMenuLink:"/dashboard/parentcategory/ViewParentCategory"
        }

    ]
},
{
    id:4,
    menuIcon:<FaDroplet />,
    menuName:"subcategory",
    subMenu:[
        {
            subMenuIcon:<LuCircleDot />,
            subMenuName:"Add sub Category",
            subMenuLink:"/dashboard/subcategory/AddSubCategory"
        },
        {
            subMenuIcon:<LuCircleDot />,
            subMenuName:"View sub Category",
            subMenuLink:"/dashboard/subcategory/ViewSubCategory"
        }

    ]
},
{
    id:5,
    menuIcon:<FaDroplet />,
    menuName:"Sub Sub Category",
    subMenu:[
        {
            subMenuIcon:<LuCircleDot />,
            subMenuName:"Add sub Category",
            subMenuLink:"/dashboard/subsubcategory/AddSubSubCategory"
        },
        {
            subMenuIcon:<LuCircleDot />,
            subMenuName:"View sub Category",
            subMenuLink:"/dashboard/subsubcategory/ViewSubSubCategory"
        }

    ]
},
{
    id:6,
    menuIcon:<FaDroplet />,
    menuName:"products",
    subMenu:[
        {
            subMenuIcon:<LuCircleDot />,
            subMenuName:"Add products",
            subMenuLink:"/dashboard/products/AddProducts"
        },
        {
            subMenuIcon:<LuCircleDot />,
            subMenuName:"View products",
            subMenuLink:"/dashboard/products/ViewProducts"
        }

    ]
},
{
    id:7,
    menuIcon:<FaDroplet />,
    menuName:"Why Choose Us",
    subMenu:[
        {
            subMenuIcon:<LuCircleDot />,
            subMenuName:"Add Why Choose Us",
            subMenuLink:"/dashboard/whychooseus/AddWhyChoose"
        },
        {
            subMenuIcon:<LuCircleDot />,
            subMenuName:"View Why Choose Us",
            subMenuLink:"/dashboard/whychooseus/ViewWhyChoose"
        }

    ]
}


]
