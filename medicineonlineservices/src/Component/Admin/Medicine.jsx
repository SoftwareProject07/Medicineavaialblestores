
// import React, { useState, useEffect } from "react";
// import { useNavigate, Link, useLocation } from "react-router-dom";
// import axios from "axios";
// import Swal from "sweetalert2";
// import "../styles/admincreateMedicine.css";

// export default function Medicine() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   // --- States ---
//   const [masterDropdownOpen, setMasterDropdownOpen] = useState(false);
//   const [listsDropdownOpen, setListsDropdownOpen] = useState(false);
//   const [isShopOpen, setIsShopOpen] = useState(true);
// const [deliverySelectTypes, setDeliverySelectTypes] = useState([]);
// const [selectedDeliverySelectTypeId, setSelectedDeliverySelectTypeId] = useState("");
//   // Form States
//   const [name, setName] = useState("");
//   const [manufacturer, setManufacturer] = useState("");
//   const [onlyMgMedicine, setOnlyMgMedicine] = useState("");
//   const [unitPrice, setUnitPrice] = useState("");
//   const [discount, setDiscount] = useState("0");
//   const [quantity, setQuantity] = useState("");
//   const [expiryDate, setExpiryDate] = useState("");
//   const [imageFile, setImageFile] = useState(null);
//   const [preview, setPreview] = useState(null);
//   const [type, setType] = useState(""); 
//   const [medicinesType, setMedicinesType] = useState("");
//   const [itemtype, setItemType] = useState("");
//   const [userId] = useState("1");

//   const handleShopToggle = () => setIsShopOpen(!isShopOpen);
  
//   const getNavLinkClass = (path) => 
//     `px-3 py-2 text-white-50 text-decoration-none d-flex align-items-center gap-3 ${location.pathname === path ? 'bg-success text-white rounded' : ''}`;
  
//   const getSubLinkClass = (path) => 
//     `px-3 py-2 text-white-50 text-decoration-none d-flex align-items-center position-relative ${location.pathname === path ? 'text-success' : ''}`;

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setImageFile(file);
//       setPreview(URL.createObjectURL(file));
//     }
//   };

//   // Load Delivery Select Type master data
// useEffect(() => {
//   const fetchDeliverySelectTypes = async () => {
//     try {
//       const response = await axios.get(
//         "https://ecommerencesite.onrender.com/api/MEDICINE/GetAllMasterDeliveryselecttypes"
//       );

//       const masterList = Array.isArray(response.data)
//         ? response.data
//         : response.data?.data || [];

//       setDeliverySelectTypes(masterList);
//     } catch (error) {
//       console.error("Delivery Select Type API Error:", error);

//       Swal.fire({
//         icon: "error",
//         title: "Unable to Load Master List",
//         text:
//           error.response?.data?.message ||
//           error.response?.data?.Message ||
//           error.message ||
//           "Could not load Delivery Select Type list.",
//         confirmButtonColor: "#198754",
//       });
//     }
//   };

//   fetchDeliverySelectTypes();
// }, []);


//   useEffect(() => {
//     return () => { if (preview) URL.revokeObjectURL(preview); };
//   }, [preview]);

//   const toDdMmYyyy = (yyyyMmDd) => {
//     if (!yyyyMmDd) return "";
//     const parts = yyyyMmDd.split("-");
//     if (parts.length === 3) {
//       const [yyyy, mm, dd] = parts;
//       return `${dd}/${mm}/${yyyy}`;
//     }
//     return yyyyMmDd;
//   };

//   const handleSave = async () => {
//     if (!name || !manufacturer || !unitPrice || !quantity || !expiryDate || !imageFile || !type) {
//       Swal.fire({
//         icon: "warning",
//         title: "Missing Fields",
//         text: "Please fill all required fields including Image File!",
//         confirmButtonColor: "#198754",
//       });
//       return;
//     }

//     const formData = new FormData();
//     formData.append("UserId", userId);
//     formData.append("Name", name.trim());
//     formData.append("Manufacturer", manufacturer.trim());
//     formData.append("OnlyMgMedicine", onlyMgMedicine.trim());
//     formData.append("UnitPrice", unitPrice);
//     formData.append("Discount", discount || 0);
//     formData.append("Quantity", quantity);
//     formData.append("ExpiryDate", toDdMmYyyy(expiryDate));
//     formData.append("Status", "1");
//     formData.append("Type", type);
//     formData.append("MedicinesType", medicinesType.trim());
//     formData.append("ItemMedicine", itemtype.trim());
//     formData.append("image", imageFile);

//     try {
//       const response = await axios.post(
//        "https://ecommerencesite.onrender.com/api/MEDICINE/CreateMedicine", 
//         formData
//       );

//       if (response.status === 200 || response.status === 201) {
//         Swal.fire({
//           icon: "success",
//           title: "Medicine Added Successfully!",
//           showConfirmButton: false,
//           timer: 1500,
//         }).then(() => {
//           navigate("/deshboardpanel");
//         });
//       }
//     } catch (error) {
//       console.error("Upload Error:", error);
//       Swal.fire({
//         icon: "error",
//         title: "Submission Failed",
//         text: "Error: " + (error.response?.data?.message || error.message),
//         confirmButtonColor: "#dc3545",
//       });
//     }
//   };

//   return (
//     <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8f9fa', margin: 0, padding: 0 }}>
//       {/* SIDEBAR - Fixed width and proper stacking context */}
//       <div style={{ 
//         width: '280px', 
//         minWidth: '280px', 
//         backgroundColor: '#16161a', 
//         padding: '24px 16px', 
//         position: 'fixed', 
//         top: 0, 
//         left: 0, 
//         height: '100vh', 
//         zIndex: 1000, 
//         overflowY: 'auto' 
//       }}>
//         <div className="brand mb-4 px-2 d-flex align-items-center">
//           <img src="/AKMedizostore.png" alt="logo" width="36px" className="me-2" />
//           <h5 className="m-0 text-white fw-bold">AKMedizo <span className="text-success" style={{ fontSize: '11px' }}>Admin</span></h5>
//         </div>

//         <div className="px-2 mb-4">
//           <div onClick={handleShopToggle} className="p-2.5 rounded d-flex align-items-center justify-content-between" style={{ cursor: 'pointer', backgroundColor: '#1e1e24', border: '1px solid #2d2d37', borderRadius: '6px' }}>
//             <div className="d-flex flex-column">
//               <span style={{ fontSize: '10px', color: '#8a8a98', fontWeight: '600' }}>Store Status</span>
//               <span className="text-white fw-bold" style={{ fontSize: '13px' }}>{isShopOpen ? "Open for Orders" : "Closed"}</span>
//             </div>
//             <i className={`fas ${isShopOpen ? "fa-toggle-on text-success" : "fa-toggle-off text-danger"}`} style={{ fontSize: '20px' }}></i>
//           </div>
//         </div>

//         <Link to="/deshboardpanel" className={getNavLinkClass("/deshboardpanel")}>
//           <i className="fas fa-chart-pie"></i> Dashboard Matrix
//         </Link>
//         <hr style={{ borderTop: '1px solid #232329', margin: '12px 0' }} />

//         {/* Master Config */}
//         <div>
//           <div onClick={() => setMasterDropdownOpen(!masterDropdownOpen)} className="d-flex align-items-center justify-content-between px-3 py-2 text-white-50" style={{ cursor: 'pointer' }}>
//             <span><i className="fas fa-sliders-h"></i> Master Config</span>
//             <i className={`fas fa-chevron-right ${masterDropdownOpen ? 'rotate-90' : ''}`}></i>
//           </div>
//           {masterDropdownOpen && (
//             <div className="ms-3 d-flex flex-column">
//              <Link to="/adminissuetype" className={getSubLinkClass("/adminissuetype")}>Add Item Type</Link>
//                 <Link to="/adminmasterassignedto" className={getSubLinkClass("/adminmasterassignedto")}>AddAssignedTO</Link>
//                 <Link to="/addadmintypes" className={getSubLinkClass("/addadmintypes")}>AddAdminTypes</Link>
//                 <Link to="/languagematerpanels" className={getSubLinkClass("/languagematerpanels")}>Language Master</Link>
//                 <Link to="/statenamemasters" className={getSubLinkClass("/statenamemasters")}>StateName Master</Link>
//                 <Link to="/citynamemasters" className={getSubLinkClass("/citynamemasters")}>CityName Master</Link> 
//                 <Link to="/addaccountmastertypes" className={getSubLinkClass("/addaccountmastertypes")}>Accountant Master Types</Link> 
//             </div>
//           )}
//         </div>

//         {/* Operations Registry */}
//         <div className="mt-2">
//           <div onClick={() => setListsDropdownOpen(!listsDropdownOpen)} className="d-flex align-items-center justify-content-between px-3 py-2 text-white-50" style={{ cursor: 'pointer' }}>
//             <span><i className="fas fa-boxes"></i> Operations Registry</span>
//             <i className={`fas fa-chevron-right ${listsDropdownOpen ? 'rotate-90' : ''}`}></i>
//           </div>
//           {listsDropdownOpen && (
//             <div className="ms-3 d-flex flex-column gap-1">
//                 <Link to="/adminmediciationtrackers" className="btn btn-outline-success w-100 mb-2 text-start">Adminmediciationtrackers</Link> 
//             <Link to="/admintestreportss" className="btn btn-outline-success w-100 mb-2 text-start">AdminTestReports</Link>
//               <Link to="/adminhealthhistorys" className="btn btn-outline-success w-100 mb-2 text-start">AdminHelathHistory</Link>
//                 <Link to="/adminmonthlyprogresses" className="btn btn-outline-success w-100 mb-2 text-start">AdminMonthlyProgress</Link>
//                 <Link to="/adminprescriptions" className="btn btn-outline-success w-100 mb-2 text-start">AdminPrescriptions</Link>
//                   <Link to="/adminhistorymanagers" className="btn btn-outline-success w-100 mb-2 text-start">AdminHistoryManager</Link>
//                 <Link to="/adminhelpsupports" className="btn btn-outline-success w-100 mb-2 text-start">AdminHelpSupport</Link>
//                 <Link to="/adminandcustomerofferapps" className="btn btn-outline-success w-100 mb-2 text-start">AdminLabTest</Link>
//                 <Link to="/deshboardpanel" className="btn btn-outline-success w-100 mb-2 text-start">Dashboard</Link> 
//                 <Link to="/customerlists" className="btn btn-outline-success w-100 mb-2 text-start">CustomerLIST</Link>
//                 <Link to="/adminFeedbackcustomerlists" className="btn btn-success w-100 mb-2 text-start">Feedback List</Link>
//                 <Link to="/adminloginlists" className="btn btn-outline-success w-100 mb-2 text-start">Admin Login List</Link>
//                 <Link to="/adminUnavailableMedicines" className="btn btn-outline-success w-100 mb-2 text-start">UnavailableMedicineList</Link>
//                 <Link to="/adminbankselectdetailss" className="btn btn-outline-success w-100 mb-2 text-start">bankselectMaster </Link>
//                 <Link to="/admincreditdetails" className="btn btn-outline-success w-100 mb-2 text-start">BankCreditAmountDetails </Link> 
//                 <Link to="/adminregisterationform" className="btn btn-outline-success w-100 mb-2 text-start">Registration Form </Link>
//                 <Link to="/adminLivenessimageLists" className="btn btn-outline-success w-100 mb-2 text-start">LivenessimageList </Link>
//                 <Link to="/admincustomerticketraiselist" className="btn btn-outline-success w-100 mb-2 text-start">customerticketraiselist </Link>
//                 <Link to="/customer-bankdetailsrefund" className="btn btn-outline-success w-100 mb-2 text-start text-decoration-none">Bank Details RefundList</Link>
//                 <Link to="/customerdeliveryaddresslist" className="btn btn-outline-success w-100 mb-2 text-start">Customer_DeliveryAddressList</Link> 
//                 <Link to="/adminlivetracker" className="btn btn-outline-success w-100 mb-2 text-start">Livetracker</Link> 
//                 <Link to="/doctor_patientdetailslists" className="btn btn-outline-success w-100 mb-2 text-start">Doctor_PatientdetailsLists</Link> 
//                 <Link to="/hrdatalists" className="btn btn-outline-success w-100 mb-2 text-start">HiringDATALIst</Link>
//                  <Link to="/qrcodeupload" className="btn btn-outline-success w-100 mb-2 text-start">qrcodeupload</Link> 
                
//                 <Link to="/accountmanagerplanelists" className="btn btn-outline-success w-100 mb-2 text-start">AccountantManagerPanelLists</Link>
//             </div>
//           )}
//         </div>
        
//         <div className="mt-4 pt-3" style={{ borderTop: '1px solid #232329' }}>
//           <button 
//             type="button" 
//             onClick={() => navigate('/header')} 
//             className="btn btn-link text-start text-danger text-decoration-none w-100 d-flex align-items-center gap-3 px-3 py-2 rounded"
//             style={{ fontSize: '13.5px' }}
//           >
//             <i className="fas fa-sign-out-alt"></i> <span>LogOut</span>
//           </button>
//         </div>
//       </div>

//       {/* FORM CONTENT - Pushed with marginLeft equal to sidebar width */}
//       <div style={{ marginLeft: '280px', padding: '20px', width: 'calc(100% - 280px)', minHeight: '100vh', display: 'flex', boxSizing: 'border-box' }}>
//         <fieldset style={{ backgroundColor: 'white', padding: '30px', borderRadius: '15px', border: '1px solid #ddd', width: '100%', flex: '1', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', margin: '0' }}>
//           <div>
//             <legend className="text-center fw-bold h3 text-success mb-4">Add New Medicine</legend>
            
//             <div className="text-center mb-4">
//               {preview ? (
//                 <img src={preview} alt="Preview" style={{ width: '140px', height: '140px', objectFit: 'cover', borderRadius: '12px', border: '1px solid #ccc' }} />
//               ) : (
//                 <div style={{ width: '140px', height: '140px', backgroundColor: '#e9ecef', borderRadius: '12px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#666' }}>No Image Selected</div>
//               )}
//             </div>

//             <div className="row">
//               <div className="col-md-4 mb-3"><label className="fw-bold">Medicine Name*</label><input placeholder="Medicine Name" className="form-control" value={name} onChange={e => setName(e.target.value)} /></div>
//               <div className="col-md-4 mb-3"><label className="fw-bold">Manufacturer*</label><input placeholder="Generic/Dublicate" className="form-control" value={manufacturer} onChange={e => setManufacturer(e.target.value)} /></div>
//               <div className="col-md-4 mb-3"><label className="fw-bold">Only Mg Medicine</label><input placeholder="e.g. 500mg" className="form-control" value={onlyMgMedicine} onChange={e => setOnlyMgMedicine(e.target.value)} /></div>
//             </div>

//             <div className="row">
//               <div className="col-md-4 mb-3"><label className="fw-bold">UnitPrice*</label><input type="number" placeholder="price" className="form-control" value={unitPrice} onChange={e => setUnitPrice(e.target.value)} /></div>
//               <div className="col-md-4 mb-3"><label className="fw-bold">Discount (%)</label><input type="number" placeholder="Medicine Price Discount" className="form-control" value={discount} onChange={e => setDiscount(e.target.value)} /></div>
//               <div className="col-md-4 mb-3"><label className="fw-bold">Quantity*</label><input type="number" placeholder="MedicineQuantity" className="form-control" value={quantity} onChange={e => setQuantity(e.target.value)} /></div>
//             </div>

//             <div className="row">
//               <div className="col-md-4 mb-3">
//                 <label className="fw-bold">Type*</label>
//                 <select className="form-select" value={type} onChange={e => setType(e.target.value)}>
//                   <option value="">Select</option>
//                   <option value="Medicines">Medicines</option>
//                   <option value="Personal Care">Personal Care</option>
//                   <option value="Health Conditions">Health Conditions</option>
//                   <option value="Vitamins & Supplements">Vitamins & Supplements</option>
//                   <option value="Diabetes Care">Diabetes Care</option>
//                   <option value="HealthCare Devices">HealthCare Devices</option>
//                   <option value="Homeopathic Medicine">Homeopathic Medicine</option>
//                   <option value="Health Guide">Health Guide</option>
//                 </select>
//               </div>
//               <div className="col-md-4 mb-3"><label className="fw-bold">Medicine Type*</label><input placeholder="Tablet/Syrup/Capsule" className="form-control" value={medicinesType} onChange={e => setMedicinesType(e.target.value)} /></div>
//               <div className="col-md-4 mb-3"><label className="fw-bold">Category*</label><input placeholder="fever/pain...etc..Medicine" className="form-control" value={itemtype} onChange={e => setItemType(e.target.value)} /></div>
//             </div>

//             <div className="row mb-4">
//               <div className="col-md-4 mb-3"><label className="fw-bold">Expiry Date*</label><input type="date" className="form-control" value={expiryDate} onChange={e => setExpiryDate(e.target.value)} /></div>
//               <div className="col-md-4 mb-3">
//                 <label className="fw-bold">Upload Image File*</label>
//                 <input 
//                   type="file" 
//                   className="form-control" 
//                   accept="image/*" 
//                   onChange={handleImageChange} 
//                 />
//               </div>
//               <div className="col-md-4 mb-3">
//   <label className="fw-bold">
//     Delivery Select Type*
//   </label>

//   <select
//     className="form-select"
//     value={selectedDeliverySelectTypeId}
//     onChange={(e) =>
//       setSelectedDeliverySelectTypeId(e.target.value)
//     }
//     required
//   >
//     <option value="">
//       Select Delivery Type
//     </option>

//     {deliverySelectTypes.map((item) => (
//       <option
//         key={item.deliveryselecttypeid}
//         value={item.deliveryselecttypeid}
//       >
//         {item.deliveryselecttype}
//       </option>
//     ))}
//   </select>
// </div>
//             </div>
//           </div>

//           <button className="btn btn-success w-100 py-3 fw-bold mt-auto" onClick={handleSave}>🚀 ADD TO INVENTORY</button>
//         </fieldset>
//       </div>
//     </div>
//   );
// }


//2/



import React, { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "../styles/admincreateMedicine.css";

const API_BASE_URL = "https://ecommerencesite.onrender.com/api/MEDICINE";

const DELIVERY_TYPE_API =
  `${API_BASE_URL}/GetAllMasterDeliveryselecttypes`;

const CREATE_MEDICINE_API =
  `${API_BASE_URL}/CreateMedicine`;

export default function Medicine() {
  const navigate = useNavigate();
  const location = useLocation();

  // Sidebar states
  const [masterDropdownOpen, setMasterDropdownOpen] = useState(false);
  const [listsDropdownOpen, setListsDropdownOpen] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(true);

  // Delivery Select Type master states
  const [deliverySelectTypes, setDeliverySelectTypes] = useState([]);
  const [selectedDeliverySelectTypeId, setSelectedDeliverySelectTypeId] =
    useState("");

  const [loadingDeliveryTypes, setLoadingDeliveryTypes] = useState(false);
  const [saving, setSaving] = useState(false);

  // Medicine form states
  const [name, setName] = useState("");
  const [manufacturer, setManufacturer] = useState("");
  const [onlyMgMedicine, setOnlyMgMedicine] = useState("");
  const [unitPrice, setUnitPrice] = useState("");
  const [discount, setDiscount] = useState("0");
  const [quantity, setQuantity] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const [type, setType] = useState("");
  const [medicinesType, setMedicinesType] = useState("");
  const [itemtype, setItemType] = useState("");

  // Change this according to your logged-in user ID
  const [userId] = useState("1");

  // --------------------------------------------------
  // Sidebar functions
  // --------------------------------------------------

  const handleShopToggle = () => {
    setIsShopOpen((previous) => !previous);
  };

  const getNavLinkClass = (path) =>
    `px-3 py-2 text-white-50 text-decoration-none d-flex align-items-center gap-3 ${
      location.pathname === path
        ? "bg-success text-white rounded"
        : ""
    }`;

  const getSubLinkClass = (path) =>
    `px-3 py-2 text-white-50 text-decoration-none d-flex align-items-center position-relative ${
      location.pathname === path ? "text-success" : ""
    }`;

  // --------------------------------------------------
  // Delivery Select Type helper functions
  // --------------------------------------------------

  const getDeliveryTypeId = (item) => {
    return (
      item.deliveryselecttypeid ??
      item.deliverySelectTypeId ??
      item.Deliveryselecttypeid ??
      item.DeliverySelectTypeId ??
      item.id ??
      ""
    );
  };

  const getDeliveryTypeName = (item) => {
    return (
      item.deliveryselecttype ??
      item.deliverySelectType ??
      item.Deliveryselecttype ??
      item.DeliverySelectType ??
      item.name ??
      ""
    );
  };

  // --------------------------------------------------
  // Load Delivery Select Type master data
  // --------------------------------------------------

  useEffect(() => {
    const fetchDeliverySelectTypes = async () => {
      setLoadingDeliveryTypes(true);

      try {
        const response = await axios.get(DELIVERY_TYPE_API);

        let masterList = [];

        if (Array.isArray(response.data)) {
          masterList = response.data;
        } else if (Array.isArray(response.data?.data)) {
          masterList = response.data.data;
        } else if (Array.isArray(response.data?.Data)) {
          masterList = response.data.Data;
        } else if (Array.isArray(response.data?.result)) {
          masterList = response.data.result;
        } else if (Array.isArray(response.data?.Result)) {
          masterList = response.data.Result;
        }

        setDeliverySelectTypes(masterList);
      } catch (error) {
        console.error(
          "Delivery Select Type API Error:",
          error
        );

        Swal.fire({
          icon: "error",
          title: "Unable to Load Master List",
          text:
            error.response?.data?.message ||
            error.response?.data?.Message ||
            error.message ||
            "Could not load Delivery Select Type list.",
          confirmButtonColor: "#198754",
        });
      } finally {
        setLoadingDeliveryTypes(false);
      }
    };

    fetchDeliverySelectTypes();
  }, []);

  // --------------------------------------------------
  // Image upload and preview
  // --------------------------------------------------

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      setImageFile(null);
      setPreview(null);
      return;
    }

    if (!file.type.startsWith("image/")) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Image",
        text: "Please select a valid image file.",
        confirmButtonColor: "#198754",
      });

      e.target.value = "";
      setImageFile(null);
      setPreview(null);
      return;
    }

    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  // Cleanup previous image preview URL
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  // --------------------------------------------------
  // Date conversion
  // --------------------------------------------------

  const toDdMmYyyy = (yyyyMmDd) => {
    if (!yyyyMmDd) {
      return "";
    }

    const parts = yyyyMmDd.split("-");

    if (parts.length === 3) {
      const [yyyy, mm, dd] = parts;

      return `${dd}/${mm}/${yyyy}`;
    }

    return yyyyMmDd;
  };

  // --------------------------------------------------
  // Save Medicine
  // --------------------------------------------------

  const handleSave = async () => {
    if (saving) {
      return;
    }

    // Required field validation
    if (
      !name.trim() ||
      !manufacturer.trim() ||
      !unitPrice ||
      !quantity ||
      !expiryDate ||
      !imageFile ||
      !type ||
      !medicinesType.trim() ||
      !itemtype.trim() ||
      !selectedDeliverySelectTypeId
    ) {
      Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        text:
          "Please fill all required fields, select Delivery Type and upload an image.",
        confirmButtonColor: "#198754",
      });

      return;
    }

    // Price validation
    const price = Number(unitPrice);

    if (!Number.isFinite(price) || price <= 0) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Unit Price",
        text: "Unit Price must be greater than zero.",
        confirmButtonColor: "#198754",
      });

      return;
    }

    // Discount validation
    const discountValue = Number(discount);

    if (
      !Number.isFinite(discountValue) ||
      discountValue < 0 ||
      discountValue > 100
    ) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Discount",
        text: "Discount must be between 0 and 100.",
        confirmButtonColor: "#198754",
      });

      return;
    }

    // Quantity validation
    const quantityValue = Number(quantity);

    if (
      !Number.isInteger(quantityValue) ||
      quantityValue <= 0
    ) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Quantity",
        text: "Quantity must be a positive whole number.",
        confirmButtonColor: "#198754",
      });

      return;
    }

    // Expiry date validation
    const selectedDate = new Date(`${expiryDate}T00:00:00`);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(selectedDate.getTime())) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Expiry Date",
        text: "Please select a valid expiry date.",
        confirmButtonColor: "#198754",
      });

      return;
    }

    if (selectedDate < today) {
      Swal.fire({
        icon: "warning",
        title: "Expired Medicine",
        text: "Expiry Date cannot be in the past.",
        confirmButtonColor: "#198754",
      });

      return;
    }

    // --------------------------------------------------
    // Create FormData
    // --------------------------------------------------

    const formData = new FormData();

    formData.append("UserId", userId);

    formData.append("Name", name.trim());

    formData.append("Manufacturer", manufacturer.trim());

    formData.append(
      "OnlyMgMedicine",
      onlyMgMedicine.trim()
    );

    formData.append("UnitPrice", String(price));

    formData.append(
      "Discount",
      String(discountValue)
    );

    formData.append(
      "Quantity",
      String(quantityValue)
    );

    formData.append(
      "ExpiryDate",
      toDdMmYyyy(expiryDate)
    );

    formData.append("Status", "1");

    formData.append("Type", type);

    formData.append(
      "MedicinesType",
      medicinesType.trim()
    );

    formData.append(
      "ItemMedicine",
      itemtype.trim()
    );

    // IMPORTANT:
    // Send the selected Delivery Select Type ID.
    // This field must match your backend model property.
    formData.append(
      "Deliveryselecttypeid",
      String(selectedDeliverySelectTypeId)
    );

    // Image field name must match your API parameter.
    formData.append("image", imageFile);

    // --------------------------------------------------
    // Submit API
    // --------------------------------------------------

    try {
      setSaving(true);

      const response = await axios.post(
        CREATE_MEDICINE_API,
        formData
      );

      if (
        response.status === 200 ||
        response.status === 201
      ) {
        await Swal.fire({
          icon: "success",
          title: "Medicine Added Successfully!",
          text: "Medicine has been added to inventory.",
          confirmButtonColor: "#198754",
        });

        navigate("/deshboardpanel");
      } else {
        Swal.fire({
          icon: "warning",
          title: "Unexpected Response",
          text: "The medicine could not be confirmed as saved.",
          confirmButtonColor: "#198754",
        });
      }
    } catch (error) {
      console.error("Medicine Upload Error:", error);

      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.Message ||
        error.response?.data?.title ||
        error.message ||
        "Something went wrong while saving medicine.";

      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: errorMessage,
        confirmButtonColor: "#dc3545",
      });
    } finally {
      setSaving(false);
    }
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
        margin: 0,
        padding: 0,
      }}
    >
      {/* SIDEBAR */}

      <div
        style={{
          width: "280px",
          minWidth: "280px",
          backgroundColor: "#16161a",
          padding: "24px 16px",
          position: "fixed",
          top: 0,
          left: 0,
          height: "100vh",
          zIndex: 1000,
          overflowY: "auto",
          boxSizing: "border-box",
        }}
      >
        <div className="brand mb-4 px-2 d-flex align-items-center">
          <img
            src="/AKMedizostore.png"
            alt="AKMedizostore logo"
            width="36"
            className="me-2"
          />

          <h5 className="m-0 text-white fw-bold">
            AKMedizo{" "}
            <span
              className="text-success"
              style={{ fontSize: "11px" }}
            >
              Admin
            </span>
          </h5>
        </div>

        {/* Store Status */}

        <div className="px-2 mb-4">
          <div
            onClick={handleShopToggle}
            className="p-2 rounded d-flex align-items-center justify-content-between"
            style={{
              cursor: "pointer",
              backgroundColor: "#1e1e24",
              border: "1px solid #2d2d37",
            }}
          >
            <div className="d-flex flex-column">
              <span
                style={{
                  fontSize: "10px",
                  color: "#8a8a98",
                  fontWeight: "600",
                }}
              >
                Store Status
              </span>

              <span
                className="text-white fw-bold"
                style={{ fontSize: "13px" }}
              >
                {isShopOpen
                  ? "Open for Orders"
                  : "Closed"}
              </span>
            </div>

            <i
              className={`fas ${
                isShopOpen
                  ? "fa-toggle-on text-success"
                  : "fa-toggle-off text-danger"
              }`}
              style={{ fontSize: "20px" }}
            />
          </div>
        </div>

        <Link
          to="/deshboardpanel"
          className={getNavLinkClass("/deshboardpanel")}
        >
          <i className="fas fa-chart-pie" />
          Dashboard Matrix
        </Link>

        <hr
          style={{
            borderTop: "1px solid #232329",
            margin: "12px 0",
          }}
        />

        {/* Master Config */}

        <div>
          <div
            onClick={() =>
              setMasterDropdownOpen((previous) => !previous)
            }
            className="d-flex align-items-center justify-content-between px-3 py-2 text-white-50"
            style={{ cursor: "pointer" }}
          >
            <span>
              <i className="fas fa-sliders-h me-2" />
              Master Config
            </span>

            <i
              className={`fas fa-chevron-right ${
                masterDropdownOpen ? "rotate-90" : ""
              }`}
            />
          </div>

          {masterDropdownOpen && (
            <div className="ms-3 d-flex flex-column">
              <Link
                to="/adminissuetype"
                className={getSubLinkClass("/adminissuetype")}
              >
                Add Item Type
              </Link>

              <Link
                to="/adminmasterassignedto"
                className={getSubLinkClass("/adminmasterassignedto")}
              >
                AddAssignedTO
              </Link>

              <Link
                to="/addadmintypes"
                className={getSubLinkClass("/addadmintypes")}
              >
                AddAdminTypes
              </Link>

              <Link
                to="/languagematerpanels"
                className={getSubLinkClass("/languagematerpanels")}
              >
                Language Master
              </Link>

              <Link
                to="/statenamemasters"
                className={getSubLinkClass("/statenamemasters")}
              >
                StateName Master
              </Link>

              <Link
                to="/citynamemasters"
                className={getSubLinkClass("/citynamemasters")}
              >
                CityName Master
              </Link>

              <Link
                to="/addaccountmastertypes"
                className={getSubLinkClass("/addaccountmastertypes")}
              >
                Accountant Master Types
              </Link>
            </div>
          )}
        </div>

        {/* Operations Registry */}

        <div className="mt-2">
          <div
            onClick={() =>
              setListsDropdownOpen((previous) => !previous)
            }
            className="d-flex align-items-center justify-content-between px-3 py-2 text-white-50"
            style={{ cursor: "pointer" }}
          >
            <span>
              <i className="fas fa-boxes me-2" />
              Operations Registry
            </span>

            <i
              className={`fas fa-chevron-right ${
                listsDropdownOpen ? "rotate-90" : ""
              }`}
            />
          </div>

          {listsDropdownOpen && (
            <div className="ms-3 d-flex flex-column gap-1">
              <Link
                to="/adminmediciationtrackers"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                Adminmediciationtrackers
              </Link>

              <Link
                to="/admintestreportss"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                AdminTestReports
              </Link>

              <Link
                to="/adminhealthhistorys"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                AdminHelathHistory
              </Link>

              <Link
                to="/adminmonthlyprogresses"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                AdminMonthlyProgress
              </Link>

              <Link
                to="/adminprescriptions"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                AdminPrescriptions
              </Link>

              <Link
                to="/adminhistorymanagers"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                AdminHistoryManager
              </Link>

              <Link
                to="/adminhelpsupports"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                AdminHelpSupport
              </Link>

              <Link
                to="/adminandcustomerofferapps"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                AdminLabTest
              </Link>

              <Link
                to="/deshboardpanel"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                Dashboard
              </Link>

              <Link
                to="/customerlists"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                CustomerLIST
              </Link>

              <Link
                to="/adminFeedbackcustomerlists"
                className="btn btn-success w-100 mb-2 text-start"
              >
                Feedback List
              </Link>

              <Link
                to="/adminloginlists"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                Admin Login List
              </Link>

              <Link
                to="/adminUnavailableMedicines"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                UnavailableMedicineList
              </Link>

              <Link
                to="/adminbankselectdetailss"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                bankselectMaster
              </Link>

              <Link
                to="/admincreditdetails"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                BankCreditAmountDetails
              </Link>

              <Link
                to="/adminregisterationform"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                Registration Form
              </Link>

              <Link
                to="/adminLivenessimageLists"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                LivenessimageList
              </Link>

              <Link
                to="/admincustomerticketraiselist"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                customerticketraiselist
              </Link>

              <Link
                to="/customer-bankdetailsrefund"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                Bank Details RefundList
              </Link>

              <Link
                to="/customerdeliveryaddresslist"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                Customer_DeliveryAddressList
              </Link>

              <Link
                to="/adminlivetracker"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                Livetracker
              </Link>

              <Link
                to="/doctor_patientdetailslists"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                Doctor_PatientdetailsLists
              </Link>

              <Link
                to="/hrdatalists"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                HiringDATALIst
              </Link>

              <Link
                to="/qrcodeupload"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                qrcodeupload
              </Link>

              <Link
                to="/accountmanagerplanelists"
                className="btn btn-outline-success w-100 mb-2 text-start"
              >
                AccountantManagerPanelLists
              </Link>
            </div>
          )}
        </div>

        {/* Logout */}

        <div
          className="mt-4 pt-3"
          style={{ borderTop: "1px solid #232329" }}
        >
          <button
            type="button"
            onClick={() => navigate("/header")}
            className="btn btn-link text-start text-danger text-decoration-none w-100 d-flex align-items-center gap-3 px-3 py-2 rounded"
            style={{ fontSize: "13.5px" }}
          >
            <i className="fas fa-sign-out-alt" />
            <span>LogOut</span>
          </button>
        </div>
      </div>

      {/* FORM CONTENT */}

      <div
        style={{
          marginLeft: "280px",
          padding: "20px",
          width: "calc(100% - 280px)",
          minHeight: "100vh",
          display: "flex",
          boxSizing: "border-box",
        }}
      >
        <fieldset
          style={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "15px",
            border: "1px solid #ddd",
            width: "100%",
            flex: "1",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            margin: 0,
          }}
        >
          <div>
            <legend className="text-center fw-bold h3 text-success mb-4">
              Add New Medicine
            </legend>

            {/* Image Preview */}

            <div className="text-center mb-4">
              {preview ? (
                <img
                  src={preview}
                  alt="Medicine Preview"
                  style={{
                    width: "140px",
                    height: "140px",
                    objectFit: "cover",
                    borderRadius: "12px",
                    border: "1px solid #ccc",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: "140px",
                    height: "140px",
                    backgroundColor: "#e9ecef",
                    borderRadius: "12px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#666",
                  }}
                >
                  No Image Selected
                </div>
              )}
            </div>

            {/* Row 1 */}

            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="fw-bold">
                  Medicine Name*
                </label>

                <input
                  type="text"
                  placeholder="Medicine Name"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="fw-bold">
                  Manufacturer*
                </label>

                <input
                  type="text"
                  placeholder="Generic/Duplicate"
                  className="form-control"
                  value={manufacturer}
                  onChange={(e) =>
                    setManufacturer(e.target.value)
                  }
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="fw-bold">
                  Only Mg Medicine
                </label>

                <input
                  type="text"
                  placeholder="e.g. 500mg"
                  className="form-control"
                  value={onlyMgMedicine}
                  onChange={(e) =>
                    setOnlyMgMedicine(e.target.value)
                  }
                />
              </div>
            </div>

            {/* Row 2 */}

            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="fw-bold">
                  Unit Price*
                </label>

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Price"
                  className="form-control"
                  value={unitPrice}
                  onChange={(e) =>
                    setUnitPrice(e.target.value)
                  }
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="fw-bold">
                  Discount (%)
                </label>

                <input
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  placeholder="Medicine Price Discount"
                  className="form-control"
                  value={discount}
                  onChange={(e) =>
                    setDiscount(e.target.value)
                  }
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="fw-bold">
                  Quantity*
                </label>

                <input
                  type="number"
                  min="1"
                  step="1"
                  placeholder="Medicine Quantity"
                  className="form-control"
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(e.target.value)
                  }
                />
              </div>
            </div>

            {/* Row 3 */}

            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="fw-bold">
                  Type*
                </label>

                <select
                  className="form-select"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="">Select</option>
                  <option value="Medicines">Medicines</option>
                  <option value="Personal Care">
                    Personal Care
                  </option>
                  <option value="Health Conditions">
                    Health Conditions
                  </option>
                  <option value="Vitamins & Supplements">
                    Vitamins & Supplements
                  </option>
                  <option value="Diabetes Care">
                    Diabetes Care
                  </option>
                  <option value="HealthCare Devices">
                    HealthCare Devices
                  </option>
                  <option value="Homeopathic Medicine">
                    Homeopathic Medicine
                  </option>
                  <option value="Health Guide">
                    Health Guide
                  </option>
                </select>
              </div>

              <div className="col-md-4 mb-3">
                <label className="fw-bold">
                  Medicine Type*
                </label>

                <input
                  type="text"
                  placeholder="Tablet/Syrup/Capsule"
                  className="form-control"
                  value={medicinesType}
                  onChange={(e) =>
                    setMedicinesType(e.target.value)
                  }
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="fw-bold">
                  Category*
                </label>

                <input
                  type="text"
                  placeholder="Fever/Pain etc."
                  className="form-control"
                  value={itemtype}
                  onChange={(e) =>
                    setItemType(e.target.value)
                  }
                />
              </div>
            </div>

            {/* Row 4 */}

            <div className="row mb-4">
              <div className="col-md-4 mb-3">
                <label className="fw-bold">
                  Expiry Date*
                </label>

                <input
                  type="date"
                  className="form-control"
                  value={expiryDate}
                  onChange={(e) =>
                    setExpiryDate(e.target.value)
                  }
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="fw-bold">
                  Upload Image File*
                </label>

                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </div>

              {/* Delivery Select Type */}

              <div className="col-md-4 mb-3">
                <label className="fw-bold">
                  Delivery Select Type*
                </label>

                <select
                  className="form-select"
                  value={selectedDeliverySelectTypeId}
                  onChange={(e) =>
                    setSelectedDeliverySelectTypeId(
                      e.target.value
                    )
                  }
                  required
                  disabled={
                    loadingDeliveryTypes ||
                    deliverySelectTypes.length === 0
                  }
                >
                  <option value="">
                    {loadingDeliveryTypes
                      ? "Loading Delivery Types..."
                      : deliverySelectTypes.length === 0
                      ? "No Delivery Types Available"
                      : "Select Delivery Type"}
                  </option>

                  {deliverySelectTypes.map((item) => {
                    const deliveryId =
                      getDeliveryTypeId(item);

                    const deliveryName =
                      getDeliveryTypeName(item);

                    return (
                      <option
                        key={deliveryId}
                        value={deliveryId}
                      >
                        {deliveryName}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>
          </div>

          {/* Submit Button */}

          <button
            type="button"
            className="btn btn-success w-100 py-3 fw-bold mt-auto"
            onClick={handleSave}
            disabled={saving || loadingDeliveryTypes}
          >
            {saving
              ? "⏳ SAVING MEDICINE..."
              : "🚀 ADD TO INVENTORY"}
          </button>
        </fieldset>
      </div>
    </div>
  );
}
