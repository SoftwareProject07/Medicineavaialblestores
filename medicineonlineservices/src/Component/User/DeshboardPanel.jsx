// import "../styles/deshboards.css";
// import "../styles/noscroll.css";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import axios from "axios";
// import { useState, useEffect } from "react";
// import * as XLSX from "xlsx"; // For dynamic excel export (Download configuration)
// import Swal from "sweetalert2"; // SweetAlert2 for modern popups

// export default function DeshboardPanel() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   // --- Core States ---
//   const [medicines, setMedicines] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isShopOpen, setIsShopOpen] = useState(localStorage.getItem("shopStatus") !== "OFF");
//   const [uploading, setUploading] = useState(false); // UI Loader control

//   // --- UI Dropdown States ---
//   const [masterDropdownOpen, setMasterDropdownOpen] = useState(false);
//   const [listsDropdownOpen, setListsDropdownOpen] = useState(false);

//   // --- Pagination States (7 elements per page) ---
//   const [currentPage, setCurrentPage] = useState(1);
//   const pageSize = 7;

//   // --- Edit Modal States ---
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [currentMed, setCurrentMed] = useState({
//     id: "",
//     name: "",
//     manufacturer: "",
//     unitPrice: "",
//     discount: "",
//     quantity: "",
//     expiryDate: "",
//     image: "",
//     itemMedicine: "",
//     type: "",
//     medicinesType: "",
//     onlyMgMedicine: ""
//   });

//   // --- Details Modal States ---
//   const [showDetailsModal, setShowDetailsModal] = useState(false);
//   const [selectedMedDetails, setSelectedMedDetails] = useState({});

//   // --- Active Helper Classes for Sidebar ---
//   const getNavLinkClass = (path) => {
//     const isActive = location.pathname === path;
//     return `d-flex align-items-center gap-3 px-3 py-2.5 rounded text-decoration-none transition-all ${
//       isActive ? "bg-success text-white fw-bold shadow-sm" : "text-white-50 hover-sidebar-menu"
//     }`;
//   };

//   const getSubLinkClass = (path) => {
//     const isActive = location.pathname === path;
//     return `position-relative d-block py-2 ps-4 text-decoration-none transition-all ${
//       isActive ? "text-success fw-bold" : "text-white-50 hover-text-white"
//     }`;
//   };

//   // --- Shop Toggle Logic ---
//   const handleShopToggle = () => {
//     const newStatus = isShopOpen ? "OFF" : "ON";
//     setIsShopOpen(!isShopOpen);
//     localStorage.setItem("shopStatus", newStatus);
//     window.dispatchEvent(new Event("storage"));

//     Swal.fire({
//       icon: 'success',
//       title: `Shop is now ${newStatus === "ON" ? "OPEN" : "CLOSED"}`,
//       timer: 1500,
//       showConfirmButton: false,
//       background: '#16161a',
//       color: '#fff'
//     });
//   };

//   // Helper Utility to parse raw API dates strictly to "DD/MM/YYYY"
//   const normalizeToDDMMYYYY = (rawDate) => {
//     if (!rawDate) return "";
//     const cleanDate = String(rawDate).trim();

//     if (/^\d{2}\/\d{2}\/\d{4}$/.test(cleanDate)) {
//       return cleanDate;
//     }

//     if (cleanDate.includes("-")) {
//       const splitT = cleanDate.split("T")[0];
//       const parts = splitT.split("-");
//       if (parts.length === 3) {
//         const year = parts[0];
//         const month = parts[1].padStart(2, '0');
//         const day = parts[2].padStart(2, '0');
//         return `${day}/${month}/${year}`;
//       }
//     }
//     return cleanDate;
//   };

//   // Convert DD/MM/YYYY to YYYY-MM-DD for HTML date input
//   const convertToInputDate = (dateStr) => {
//     if (!dateStr) return "";
//     if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
//     const parts = dateStr.split("/");
//     if (parts.length === 3) {
//       return `${parts[2]}-${parts[1]}-${parts[0]}`;
//     }
//     return "";
//   };

//   // Convert YYYY-MM-DD from HTML date input back to DD/MM/YYYY
//   const convertFromInputDate = (dateStr) => {
//     if (!dateStr) return "";
//     if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateStr)) return dateStr;
//     const parts = dateStr.split("-");
//     if (parts.length === 3) {
//       return `${parts[2]}/${parts[1]}/${parts[0]}`;
//     }
//     return dateStr;
//   };

//   // --- Fetch Data from API & Normalize ---
//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const res = await axios.get(
//         "https://ecommerencesite.onrender.com/api/MEDICINE/AllListMedicineProduct"
//       );

//       const rawData = Array.isArray(res.data)
//         ? res.data
//         : (res.data?.lsTmedicines || res.data?.listMedicine || res.data?.data || res.data?.result || []);

//       const normalized = rawData.map(m => ({
//         id: m.id || m.Id || m._id || 0,
//         name: m.name || m.Name || "",
//         manufacturer: m.manufacturer || m.Manufacturer || "",
//         unitPrice: m.unitPrice || m.UnitPrice || 0,
//         discount: m.discount || m.Discount || 0,
//         quantity: m.quantity || m.Quantity || 0,
//         expiryDate: normalizeToDDMMYYYY(m.expiryDate || m.ExpiryDate),
//         image: m.image || m.Image || "",
//         itemMedicine: m.itemMedicine || m.ItemMedicine || "",
//         type: m.type || m.Type || "",
//         medicinesType: m.medicinesType || m.MedicinesType || "",
//         // Explicitly mapping all variations including exact casing from API responses
//         onlyMgMedicine: m.onlyMgMedicine || m.OnlyMgMedicine || m.ONlyMgMEDICINE || m.oNlyMgMEDICINE || m.ONLYMGMEDICINE || ""
//       }));

//       setMedicines(normalized);
//     } catch (err) {
//       console.error("Fetch Error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   // --- Excel Download Logic ---
//   const handleDownloadExcel = () => {
//     if (medicines.length === 0) {
//       Swal.fire({ icon: 'warning', title: 'No data available to download.', background: '#16161a', color: '#fff' });
//       return;
//     }

//     const dataToExport = medicines.map((m) => ({
//       "Medicine Name": m.name,
//       "Manufacturer": m.manufacturer,
//       "Unit Price (₹)": m.unitPrice,
//       "Discount (%)": m.discount,
//       "Quantity": m.quantity,
//       "Expiry Date": m.expiryDate,
//       "Health Condition (Type)": m.type,
//       "Category (ItemMedicine)": m.itemMedicine,
//       "MedicinesType (Form)": m.medicinesType,
//       "ONlyMgMEDICINE": m.onlyMgMedicine
//     }));

//     const ws = XLSX.utils.json_to_sheet(dataToExport);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Medicines");
//     XLSX.writeFile(wb, "AKMedizo_All_Medicines.xlsx");
//   };

//   // --- Excel Upload ---
//   const handleExcelUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setUploading(true);
//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       const response = await axios.post(
//         'https://ecommerencesite.onrender.com/api/MEDICINE/UploadExcel',
//         formData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data"
//           }
//         }
//       );

//       if (response.status === 200 || response.data?.success) {
//         Swal.fire({ icon: 'success', title: 'Success!', text: 'The Excel file has been successfully uploaded.', background: '#16161a', color: '#fff' });
//         fetchData();
//       } else {
//         Swal.fire({ icon: 'error', title: 'Failed', text: response.data?.message || 'Unknown server response', background: '#16161a', color: '#fff' });
//       }

//     } catch (err) {
//       console.error("Excel Upload Controller Error:", err);
//       const serverError = err.response?.data?.error || err.response?.data?.message || err.message;
//       Swal.fire({ icon: 'error', title: 'Server Error', text: serverError, background: '#16161a', color: '#fff' });
//     } finally {
//       setUploading(false);
//       e.target.value = "";
//     }
//   };

//   const handleEditImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setCurrentMed({ ...currentMed, image: reader.result });
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleDelete = async (id, name) => {
//     Swal.fire({
//       title: `Kya aap "${name}" ko delete karna chahte hain?`,
//       icon: 'warning',
//       showCancelButton: true,
//       confirmButtonColor: '#d33',
//       cancelButtonColor: '#3085d6',
//       confirmButtonText: 'Yes, delete it!',
//       background: '#16161a',
//       color: '#fff'
//     }).then(async (result) => {
//       if (result.isConfirmed) {
//         try {
//           await axios.delete(`https://ecommerencesite.onrender.com/api/MEDICINE/DeleteMedicine/${id}`);
//           setMedicines(prev => prev.filter(m => m.id !== id));
//           Swal.fire({ icon: 'success', title: 'Deleted!', background: '#16161a', color: '#fff' });
//         } catch (err) {
//           Swal.fire({ icon: 'error', title: 'Delete failed.', background: '#16161a', color: '#fff' });
//         }
//       }
//     });
//   };

//   const openEditModal = (med) => {
//     setCurrentMed({
//       id: med.id || "",
//       name: med.name || "",
//       manufacturer: med.manufacturer || "",
//       unitPrice: med.unitPrice || "",
//       discount: med.discount || "",
//       quantity: med.quantity || "",
//       expiryDate: normalizeToDDMMYYYY(med.expiryDate),
//       image: med.image || "",
//       itemMedicine: med.itemMedicine || "",
//       type: med.type || "",
//       medicinesType: med.medicinesType || "",
//       onlyMgMedicine: med.onlyMgMedicine || ""
//     });
//     setShowEditModal(true);
//   };

//   const openDetailsModal = (med) => {
//     setSelectedMedDetails(med);
//     setShowDetailsModal(true);
//   };

//   const handleUpdateSubmit = async (e) => {
//     e.preventDefault();
//     let finalExpiryDate = String(currentMed.expiryDate || "").trim();

//     if (finalExpiryDate.includes("-") && !finalExpiryDate.includes("/")) {
//       const parts = finalExpiryDate.split("-");
//       if (parts.length === 3 && parts[0].length === 4) {
//         finalExpiryDate = `${parts[2]}/${parts[1]}/${parts[0]}`;
//       }
//     }

//     const ddMmYyyyRegex = /^\d{2}\/\d{2}\/\d{4}$/;
//     if (!ddMmYyyyRegex.test(finalExpiryDate)) {
//       const d = new Date();
//       const dd = String(d.getDate()).padStart(2, '0');
//       const mm = String(d.getMonth() + 1).padStart(2, '0');
//       const yyyy = d.getFullYear() + 2;
//       finalExpiryDate = `${dd}/${mm}/${yyyy}`;
//     }

//     const updatePayload = {
//       id: parseInt(currentMed.id || 0),
//       Id: parseInt(currentMed.id || 0),
//       name: String(currentMed.name || "").trim(),
//       Name: String(currentMed.name || "").trim(),
//       manufacturer: String(currentMed.manufacturer || "N/A").trim(),
//       Manufacturer: String(currentMed.manufacturer || "N/A").trim(),
//       unitPrice: parseFloat(currentMed.unitPrice) || 0,
//       UnitPrice: parseFloat(currentMed.unitPrice) || 0,
//       quantity: parseInt(currentMed.quantity) || 0,
//       Quantity: parseInt(currentMed.quantity) || 0,
//       expiryDate: finalExpiryDate,
//       ExpiryDate: finalExpiryDate,
//       image: currentMed.image ? String(currentMed.image) : "",
//       Image: currentMed.image ? String(currentMed.image) : "",
//       itemMedicine: String(currentMed.itemMedicine || "N/A").trim(),
//       ItemMedicine: String(currentMed.itemMedicine || "N/A").trim(),
//       type: String(currentMed.type || "N/A").trim(),
//       Type: String(currentMed.type || "N/A").trim(),
//       medicinesType: String(currentMed.medicinesType || "N/A").trim(),
//       MedicinesType: String(currentMed.medicinesType || "N/A").trim(),
//       onlyMgMedicine: String(currentMed.onlyMgMedicine || "").trim(),
//       OnlyMgMedicine: String(currentMed.onlyMgMedicine || "").trim(),
//       ONlyMgMEDICINE: String(currentMed.onlyMgMedicine || "").trim(),
//       discount: parseFloat(currentMed.discount) || 0,
//       Discount: parseFloat(currentMed.discount) || 0,
//       status: 1,
//       Status: 1
//     };

//     try {
//       const apiUrl = "https://ecommerencesite.onrender.com/api/MEDICINE/UpdateMedicine";
//       const response = await axios.put(apiUrl, updatePayload, {
//         headers: {
//           "Content-Type": "application/json"
//         }
//       });

//       if (response.status === 200 || response.status === 204 || response.data) {
//         await fetchData();
//         setShowEditModal(false);
//         Swal.fire({
//           icon: 'success',
//           title: 'Updated Successfully!',
//           background: '#16161a',
//           color: '#fff'
//         });
//       }
//     } catch (err) {
//       console.error("Update error detail:", err);
//       let errorMsg = "Please review inputs.";
//       if (err.response && err.response.data) {
//         errorMsg = typeof err.response.data === 'string'
//           ? err.response.data
//           : JSON.stringify(err.response.data.errors || err.response.data);
//       }
//       Swal.fire({
//         icon: 'error',
//         title: 'Update Failed',
//         text: errorMsg,
//         background: '#16161a',
//         color: '#fff'
//       });
//     }
//   };

//   // --- Search Filtering ---
//   const filteredMedicines = medicines.filter(m =>
//     m.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const totalPages = Math.ceil(filteredMedicines.length / pageSize);
//   const startIndex = (currentPage - 1) * pageSize;
//   const paginatedMedicines = filteredMedicines.slice(startIndex, startIndex + pageSize);

//   return (
//     <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#121212' }}>

//       {/* SIDEBAR */}
//       <div style={{
//         width: '280px',
//         backgroundColor: '#16161a',
//         padding: '24px 16px',
//         position: 'fixed',
//         height: '100vh',
//         zIndex: 100,
//         overflowY: 'auto',
//         borderRight: '1px solid #232329'
//       }}>
//         <div className="brand mb-4 px-2 d-flex align-items-center">
//           <img src="/AKMedizostore.png" alt="logo" width="36px" className="me-2" />
//           <h5 className="m-0 text-white fw-bold tracking-wide" style={{ letterSpacing: '0.5px' }}>
//             AKMedizo <span className="text-success" style={{ fontSize: '11px' }}>Admin</span>
//           </h5>
//         </div>

//         <div className="px-2 mb-4">
//           <div
//             onClick={handleShopToggle}
//             className="p-2.5 rounded d-flex align-items-center justify-content-between transition-all"
//             style={{ cursor: 'pointer', backgroundColor: '#1e1e24', border: '1px solid #2d2d37', borderRadius: '6px' }}
//           >
//             <div className="d-flex flex-column">
//               <span style={{ fontSize: '10px', color: '#8a8a98', fontWeight: '600', textTransform: 'uppercase' }}>Store Status</span>
//               <span className="text-white fw-bold" style={{ fontSize: '13px' }}>{isShopOpen ? "Open for Orders" : "Closed / Offline"}</span>
//             </div>
//             <i className={`fas fa-2xl ${isShopOpen ? "fa-toggle-on text-success" : "fa-toggle-off text-danger"}`} style={{ fontSize: '24px' }}></i>
//           </div>
//         </div>

//         <div className="d-flex flex-column gap-1">
//           <span className="px-3 text-uppercase fw-bold text-muted" style={{ fontSize: '10px', letterSpacing: '1px' }}>Core Navigation</span>

//           <Link to="/deshboardpanel" className={getNavLinkClass("/deshboardpanel")}>
//             <i className="fas fa-chart-pie" style={{ fontSize: '13.5px' }}></i>
//             <span style={{ fontSize: '13.5px' }}>Dashboard Matrix</span>
//           </Link>

//           <hr style={{ borderTop: '1px solid #232329', margin: '12px 0' }} />

//           <div className="mt-2">
//             <div
//               onClick={() => setMasterDropdownOpen(!masterDropdownOpen)}
//               className="d-flex align-items-center justify-content-between px-3 py-2 text-white-50 rounded user-select-none hover-sidebar-menu"
//               style={{ cursor: 'pointer', fontSize: '13.5px' }}
//             >
//               <span className="d-flex align-items-center gap-3">
//                 <i className="fas fa-sliders-h"></i> Master Config
//               </span>
//               <i className={`fas fa-chevron-right transition-transform ${masterDropdownOpen ? 'rotate-90' : ''}`} style={{ fontSize: '10px' }}></i>
//             </div>

//             {masterDropdownOpen && (
//               <div className="position-relative ms-3 mt-1 d-flex flex-column" style={{ paddingLeft: '8px', fontSize: '13px' }}>
//                 <div className="position-absolute" style={{ left: '6px', top: '0', bottom: '14px', width: '1.5px', backgroundColor: '#2d2d37' }}></div>

//                 <Link to="/adminissuetype" className={getSubLinkClass("/adminissuetype")}>Add Item Type</Link>
//                 <Link to="/adminmasterassignedto" className={getSubLinkClass("/adminmasterassignedto")}>AddAssignedTO</Link>
//                 <Link to="/addadmintypes" className={getSubLinkClass("/addadmintypes")}>AddAdminTypes</Link>
//                 <Link to="/languagematerpanels" className={getSubLinkClass("/languagematerpanels")}>Language Master</Link>
//                 <Link to="/statenamemasters" className={getSubLinkClass("/statenamemasters")}>StateName Master</Link>
//                 <Link to="/citynamemasters" className={getSubLinkClass("/citynamemasters")}>CityName Master</Link>
//  <Link to="/addaccountmastertypes" className={getSubLinkClass("/addaccountmastertypes")}>
//                                                <i className="fas fa-language"></i>      Accountant Master Types
//                                            </Link>
//                                                   <Link to="/masterdeliveryselecttypes" className={getSubLinkClass("/masterdeliveryselecttypes")}>MasterDeliverySelectTypes</Link>
//               </div>
//             )}
//           </div>

//           <div>
//             <div
//               onClick={() => setListsDropdownOpen(!listsDropdownOpen)}
//               className="d-flex align-items-center justify-content-between px-3 py-2 text-white-50 rounded user-select-none hover-sidebar-menu"
//               style={{ cursor: 'pointer', fontSize: '13.5px' }}
//             >
//               <span className="d-flex align-items-center gap-3">
//                 <i className="fas fa-boxes"></i> Operations Registry
//               </span>
//               <i className={`fas fa-chevron-right transition-transform ${listsDropdownOpen ? 'rotate-90' : ''}`} style={{ fontSize: '10px' }}></i>
//             </div>

//             {listsDropdownOpen && (
//               <div className="position-relative ms-3 mt-1 d-flex flex-column" style={{ paddingLeft: '8px', fontSize: '13px' }}>
//                 <div className="position-absolute" style={{ left: '6px', top: '0', bottom: '14px', width: '1.5px', backgroundColor: '#2d2d37' }}></div>

//            <Link to="/adminmediciationtrackers" className="btn btn-outline-success w-100 mb-2 text-start">Mediciationtrackers</Link>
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
//                                 <Link to="/qrcodeupload" className="btn btn-outline-success w-100 mb-2 text-start">qrcodeupload</Link>

//                 <Link to="/accountmanagerplanelists" className="btn btn-outline-success w-100 mb-2 text-start">AccountantManagerPanelLists</Link>
//                 <Link to="/happyclients" className="btn btn-outline-success w-100 mb-2 text-start">HappyClients</Link>
//               </div>
//             )}
//           </div>

//           <div className="mt-4 pt-3" style={{ borderTop: '1px solid #232329' }}>
//             <button
//               type="button"
//               onClick={() => navigate('/header')}
//               className="btn btn-link text-start text-danger text-decoration-none w-100 d-flex align-items-center gap-3 px-3 py-2 rounded hover-sidebar-logout"
//               style={{ fontSize: '13.5px' }}
//             >
//               <i className="fas fa-sign-out-alt"></i> <span>LogOut</span>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* MAIN CONTENT AREA */}
//       <div style={{ flex: 1, marginLeft: '280px', padding: '30px' }}>
//         <div className="d-flex justify-content-between align-items-center mb-4 text-white">
//           <h2>Medicines Management</h2>
//           <div className="d-flex align-items-center gap-2">
//             <label className={`btn btn-success btn-sm px-2 mb-0 d-flex align-items-center gap-2 ${uploading ? 'disabled' : ''}`} style={{ cursor: 'pointer' }}>
//               {uploading ? "Uploading..." : "Upload All Medicine"}
//               {uploading ? <span className="spinner-border spinner-border-sm"></span> : <i className="fa-solid fa-upload"></i>}
//               <input
//                 type="file"
//                 accept=".xlsx, .xls"
//                 style={{ display: "none" }}
//                 onChange={handleExcelUpload}
//                 disabled={uploading}
//               />
//             </label>

//             <button
//               type="button"
//               onClick={handleDownloadExcel}
//               className="btn btn-info btn-sm px-2 text-white"
//               style={{ fontWeight: "bold" }}
//             >
//               Download All Medicine <i className="fa-solid fa-download"></i>
//             </button>

//             <Link to="/deshboardpanel/medicines" className="btn btn-success btn-sm px-4">Add Medicine</Link>
//           </div>
//         </div>

//         <input
//           className="form-control mb-4 bg-dark text-white border-secondary"
//           placeholder="Search All Medicines..."
//           value={searchTerm}
//           onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
//         />

//         <div className="table-responsive bg-dark rounded border border-secondary">
//           <table className="table table-dark table-hover mb-0" style={{ fontSize: '13px' }}>
//             <thead className="table-secondary text-dark">
//               <tr>
//                 <th>Name</th>
//                 <th>Manufacturer</th>
//                 <th>Price</th>
//                 <th>Discount</th>
//                 <th>Qty</th>
//                 <th>Expiry</th>
//                 <th>Category</th>
//                 <th>Type</th>
//                 <th>MedType</th>
//                 <th>Mg Info</th>
//                 <th>Image</th>
//                 <th className="text-center">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr><td colSpan="12" className="text-center p-5">Loading...</td></tr>
//               ) : paginatedMedicines.length === 0 ? (
//                 <tr><td colSpan="12" className="text-center p-5 text-white-50">No Medicines Found. Upload excel or add some!</td></tr>
//               ) : paginatedMedicines.map((med) => (
//                 <tr key={med.id}>
//                   <td className="text-info fw-bold">{med.name}</td>
//                   <td>{med.manufacturer}</td>
//                   <td>₹{med.unitPrice}</td>
//                   <td className="text-warning">{med.discount}%</td>
//                   <td><span className={`badge ${med.quantity > 0 ? 'bg-primary' : 'bg-danger'}`}>{med.quantity}</span></td>
//                   <td>{med.expiryDate}</td>
//                   <td>{med.itemMedicine}</td>

//                   <td>{med.type}</td>
//                   <td className="text-success">{med.medicinesType}</td>
//                   <td>{med.onlyMgMedicine}</td>
//                   <td>
//                     {(() => {
//                       const imgValue = med?.Image || med?.image;

//                       if (!imgValue || imgValue.includes('placeholder.com')) {
//                         return <span style={{ fontSize: '11px', color: '#888' }}>No Image</span>;
//                       }

//                       let imageUrl = imgValue;
//                       if (imgValue.startsWith('data:image') || imgValue.startsWith('http') || imgValue.startsWith('blob:')) {
//                         imageUrl = imgValue;
//                       } else {
//                         const cleanName = imgValue.replace(/^uploads[\\/]/, '').replace(/^\/+/, '');
//                         imageUrl = `https://ecommerencesite.onrender.com/uploads/${encodeURIComponent(cleanName)}`;
//                       }

//                       return (
//                         <img
//                           src={imageUrl}
//                           alt="medicine"
//                           style={{
//                             width: '45px',
//                             height: '45px',
//                             objectFit: 'cover',
//                             borderRadius: '4px',
//                             border: '1px solid #555'
//                           }}
//                           onError={(e) => {
//                             e.target.onerror = null;
//                             e.target.src = "https://cdn-icons-png.flaticon.com/512/822/822148.png";
//                           }}
//                         />
//                       );
//                     })()}
//                   </td>
//                   <td className="text-center">
//                     <button type="button" className="btn btn-sm btn-outline-info me-1" onClick={() => openDetailsModal(med)}>Details</button>
//                     <button type="button" className="btn btn-sm btn-outline-primary me-1" onClick={() => openEditModal(med)}>Edit</button>
//                     <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(med.id, med.name)}>Del</button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* PAGINATION */}
//         <div className="d-flex justify-content-between align-items-center mt-3 text-white-50">
//           <small>Showing {paginatedMedicines.length} of {filteredMedicines.length} results</small>
//           <div className="btn-group">
//             <button type="button" className="btn btn-sm btn-outline-success" disabled={currentPage === 1} onClick={() => setCurrentPage(prev => prev - 1)}>Prev</button>
//             <button type="button" className="btn btn-sm btn-success" disabled>{currentPage} / {totalPages || 1}</button>
//             <button type="button" className="btn btn-sm btn-outline-success" disabled={currentPage >= totalPages || totalPages === 0} onClick={() => setCurrentPage(prev => prev + 1)}>Next</button>
//           </div>
//         </div>
//       </div>

//       {/* DETAILS MODAL */}
//       {showDetailsModal && (
//         <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.9)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000 }}>
//           <div className="bg-dark p-4 rounded border border-secondary" style={{ width: '500px', maxHeight: '90vh', overflowY: 'auto', color: 'white' }}>
//             <h4 className="text-info mb-3 text-center">Medicine Complete Details</h4>
//             <div className="d-flex flex-column gap-2" style={{ fontSize: '14px' }}>
//               <div><strong>Name:</strong> {selectedMedDetails.name}</div>
//               <div><strong>Manufacturer:</strong> {selectedMedDetails.manufacturer}</div>
//               <div><strong>Unit Price:</strong> ₹{selectedMedDetails.unitPrice}</div>
//               <div><strong>Discount:</strong> {selectedMedDetails.discount}%</div>
//               <div><strong>Quantity:</strong> {selectedMedDetails.quantity}</div>
//               <div><strong>Expiry Date:</strong> {selectedMedDetails.expiryDate}</div>
//               <div><strong>Category (ItemMedicine):</strong> {selectedMedDetails.itemMedicine}</div>
//               <div><strong>Type:</strong> {selectedMedDetails.type}</div>
//               <div><strong>Medicines Type:</strong> {selectedMedDetails.medicinesType}</div>
//               <div><strong>Only Mg Medicine:</strong> {selectedMedDetails.onlyMgMedicine}</div>
//             </div>
//             <div className="d-flex justify-content-end mt-4">
//               <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowDetailsModal(false)}>Close</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* EDIT MODAL */}
//       {showEditModal && (
//         <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.9)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000 }}>
//           <div className="bg-dark p-4 rounded border border-secondary" style={{ width: '700px', maxHeight: '90vh', overflowY: 'auto', color: 'white' }}>
//             <h4 className="text-primary mb-4 text-center">Update Medicine Details</h4>
//             <form onSubmit={handleUpdateSubmit}>
//               <div className="row">
//                 <div className="col-md-6 mb-3">
//                   <label className="small text-white-50">Medicine Name*</label>
//                   <input placeholder="Medicine Name" type="text" className="form-control bg-dark text-white border-secondary" value={currentMed.name} onChange={(e) => setCurrentMed({ ...currentMed, name: e.target.value })} required />
//                 </div>
//                 <div className="col-md-6 mb-3">
//                   <label className="small text-white-50">Manufacturer*</label>
//                   <input placeholder="Generic/Dublicate" type="text" className="form-control bg-dark text-white border-secondary" value={currentMed.manufacturer} onChange={(e) => setCurrentMed({ ...currentMed, manufacturer: e.target.value })} />
//                 </div>
//                 <div className="col-md-4 mb-3">
//                   <label className="small text-white-50">Unit Price*</label>
//                   <input type="number" step="any" placeholder="price" className="form-control bg-dark text-white border-secondary" value={currentMed.unitPrice} onChange={(e) => setCurrentMed({ ...currentMed, unitPrice: e.target.value })} />
//                 </div>
//                 <div className="col-md-4 mb-3">
//                   <label className="small text-white-50">Discount (%)</label>
//                   <input type="number" step="any" placeholder="0" className="form-control bg-dark text-white border-secondary" value={currentMed.discount} onChange={(e) => setCurrentMed({ ...currentMed, discount: e.target.value })} />
//                 </div>
//                 <div className="col-md-4 mb-3">
//                   <label className="small text-white-50">Quantity*</label>
//                   <input type="number" placeholder="MedicineQuantity" className="form-control bg-dark text-white border-secondary" value={currentMed.quantity} onChange={(e) => setCurrentMed({ ...currentMed, quantity: e.target.value })} />
//                 </div>
//                 <div className="col-md-4 mb-3">
//                   <label className="small text-white-50">Type*</label>
//                   <select className="form-select bg-dark text-white border-secondary" value={currentMed.type} onChange={e => setCurrentMed({ ...currentMed, type: e.target.value })}>
//                     <option value="">Select</option>
//                     <option value="Medicines">Medicines</option>
//                     <option value="Personal Care">Personal Care</option>
//                     <option value="Health Conditions">Health Conditions</option>
//                     <option value="Vitamins & Supplements">Vitamins & Supplements</option>
//                     <option value="Diabetes Care">Diabetes Care</option>
//                     <option value="HealthCare Devices">HealthCare Devices</option>
//                     <option value="Homeopathic Medicine">Homeopathic Medicine</option>
//                     <option value="Health Guide">Health Guide</option>
//                   </select>
//                 </div>
//                 <div className="col-md-4 mb-3">
//                   <label className="small text-white-50">Medicine Type*</label>
//                   <input placeholder="Tablet/Syrup/Capsule" type="text" className="form-control bg-dark text-white border-secondary" value={currentMed.medicinesType} onChange={(e) => setCurrentMed({ ...currentMed, medicinesType: e.target.value })} />
//                 </div>
//                 <div className="col-md-4 mb-3">
//                   <label className="small text-white-50">Category*</label>
//                   <input placeholder="fever/pain...etc..Medicine" type="text" className="form-control bg-dark text-white border-secondary" value={currentMed.itemMedicine} onChange={(e) => setCurrentMed({ ...currentMed, itemMedicine: e.target.value })} />
//                 </div>
//                 <div className="col-md-4 mb-3">
//                   <label className="small text-white-50">Only Mg Medicine</label>
//                   <input placeholder="Mg value (e.g. 500mg)" type="text" className="form-control bg-dark text-white border-secondary" value={currentMed.onlyMgMedicine} onChange={(e) => setCurrentMed({ ...currentMed, onlyMgMedicine: e.target.value })} />
//                 </div>
//                 <div className="col-md-4 mb-3">
//                   <label className="small text-white-50">Expiry Date*</label>
//                   <input
//                     type="date"
//                     className="form-control bg-dark text-white border-secondary"
//                     value={convertToInputDate(currentMed.expiryDate)}
//                     onChange={(e) => setCurrentMed({ ...currentMed, expiryDate: convertFromInputDate(e.target.value) })}
//                   />
//                 </div>
//                 <div className="col-md-4 mb-3">
//                   <label className="small text-white-50">Upload Image File*</label>
//                   <input
//                     type="file"
//                     accept="image/*"
//                     className="form-control bg-dark text-white border-secondary"
//                     onChange={handleEditImageChange}
//                   />
//                 </div>
//               </div>
//               <div className="d-flex justify-content-end gap-2 mt-3">
//                 <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowEditModal(false)}>Cancel</button>
//                 <button type="submit" className="btn btn-primary btn-sm">Save Changes</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


//2.///



// import "../styles/deshboards.css";
// import "../styles/noscroll.css";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import axios from "axios";
// import { useState, useEffect, useMemo } from "react";
// import * as XLSX from "xlsx";
// import Swal from "sweetalert2";

// const API_BASE = "https://ecommerencesite.onrender.com/api/MEDICINE";
// const IMAGE_BASE = "https://ecommerencesite.onrender.com/uploads/";

// const read = (obj, ...keys) => {
//   for (const key of keys) {
//     const value = obj?.[key];
//     if (value !== undefined && value !== null) return value;
//   }
//   return "";
// };

// const normalizeDate = (value) => {
//   if (!value) return "";
//   const text = String(value).trim();
//   if (/^\d{2}\/\d{2}\/\d{4}$/.test(text)) return text;
//   const datePart = text.split("T")[0];
//   if (/^\d{4}-\d{2}-\d{2}$/.test(datePart)) {
//     const [year, month, day] = datePart.split("-");
//     return `${day}/${month}/${year}`;
//   }
//   return text;
// };

// const toInputDate = (value) => {
//   const text = normalizeDate(value);
//   if (/^\d{2}\/\d{2}\/\d{4}$/.test(text)) {
//     const [day, month, year] = text.split("/");
//     return `${year}-${month}-${day}`;
//   }
//   return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : "";
// };

// const toApiDate = (value) => {
//   const text = String(value || "").trim();
//   if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
//     const [year, month, day] = text.split("-");
//     return `${day}/${month}/${year}`;
//   }
//   return normalizeDate(text);
// };

// const normalizeMedicine = (m) => ({
//   id: read(m, "id", "Id", "medicineId", "MedicineId", "_id"),
//   name: read(m, "name", "Name"),
//   manufacturer: read(m, "manufacturer", "Manufacturer"),
//   unitPrice: read(m, "unitPrice", "UnitPrice", "price", "Price") ?? 0,
//   discount: read(m, "discount", "Discount") ?? 0,
//   quantity: read(m, "quantity", "Quantity") ?? 0,
//   expiryDate: normalizeDate(read(m, "expiryDate", "ExpiryDate")),
//   image: read(m, "image", "Image"),
//   itemMedicine: read(m, "itemMedicine", "ItemMedicine"),
//   type: read(m, "type", "Type"),
//   medicinesType: read(m, "medicinesType", "MedicinesType"),
//   onlyMgMedicine: read(m, "onlyMgMedicine", "OnlyMgMedicine", "ONlyMgMEDICINE", "oNlyMgMEDICINE", "ONLYMGMEDICINE"),
//   deliverySelectTypeId: read(m, "deliveryselecttypeid", "Deliveryselecttypeid", "deliverySelectTypeId", "DeliverySelectTypeId", "DeliverySelectTypeID"),
//   deliverySelectType: read(m, "deliveryselecttype", "Deliveryselecttype", "deliverySelectType", "DeliverySelectType", "deliveryselecttypename", "Deliveryselecttypename"),
// });

// const getImageUrl = (image) => {
//   if (!image || String(image).includes("placeholder.com")) return "";
//   const value = String(image).trim();
//   if (/^(data:image|https?:\/\/|blob:)/i.test(value)) return value;
//   const cleanName = value.replace(/^uploads[\\/]/i, "").replace(/^\/+/, "");
//   return `${IMAGE_BASE}${cleanName.split("/").map(encodeURIComponent).join("/")}`;
// };

// const emptyMedicine = {
//   id: "", name: "", manufacturer: "", unitPrice: "", discount: "", quantity: "",
//   expiryDate: "", image: "", itemMedicine: "", type: "", medicinesType: "", onlyMgMedicine: "",
//   deliverySelectTypeId: "", deliverySelectType: "",
// };

// export default function DeshboardPanel() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [medicines, setMedicines] = useState([]);
//   const [deliverySelectTypes, setDeliverySelectTypes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isShopOpen, setIsShopOpen] = useState(localStorage.getItem("shopStatus") !== "OFF");
//   const [uploading, setUploading] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [masterDropdownOpen, setMasterDropdownOpen] = useState(false);
//   const [listsDropdownOpen, setListsDropdownOpen] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const pageSize = 7;
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [currentMed, setCurrentMed] = useState(emptyMedicine);
//   const [showDetailsModal, setShowDetailsModal] = useState(false);
//   const [selectedMedDetails, setSelectedMedDetails] = useState(null);

//   const getNavLinkClass = (path) => `d-flex align-items-center gap-3 px-3 py-2 rounded text-decoration-none ${location.pathname === path ? "bg-success text-white fw-bold shadow-sm" : "text-white-50 hover-sidebar-menu"}`;
//   const getSubLinkClass = (path) => `position-relative d-block py-2 ps-4 text-decoration-none ${location.pathname === path ? "text-success fw-bold" : "text-white-50 hover-text-white"}`;

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.get(`${API_BASE}/AllListMedicineProduct`);
//       const data = Array.isArray(response.data)
//         ? response.data
//         : response.data?.lsTmedicines || response.data?.listMedicine || response.data?.data || response.data?.result || [];
//       setMedicines(Array.isArray(data) ? data.map(normalizeMedicine) : []);
//     } catch (error) {
//       console.error("Fetch medicines failed:", error);
//       Swal.fire({ icon: "error", title: "Unable to load medicines", text: error.response?.data?.message || error.message, background: "#16161a", color: "#fff" });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchDeliverySelectTypes = async () => {
//     try {
//       const response = await axios.get(`${API_BASE}/GetAllMasterDeliveryselecttypes`);
//       const data = Array.isArray(response.data)
//         ? response.data
//         : response.data?.data || response.data?.result || response.data?.$values || response.data?.list || response.data?.lsTmasterdeliveryselecttypes || response.data?.listMasterDeliveryselecttype || response.data?.masterDeliveryselecttypes || [];
//       setDeliverySelectTypes(Array.isArray(data) ? data : []);
//     } catch (error) {
//       console.error("Delivery select type master list failed:", error);
//       setDeliverySelectTypes([]);
//     }
//   };

//   const getDeliverySelectTypeName = (medicine) => {
//     const directName = read(medicine, "deliverySelectType", "Deliveryselecttype", "deliveryselecttype", "DeliverySelectType");
//     if (directName) return directName;
//     const id = read(medicine, "deliverySelectTypeId", "deliveryselecttypeid", "Deliveryselecttypeid", "DeliverySelectTypeId");
//     const master = deliverySelectTypes.find((item) => String(read(item, "deliveryselecttypeid", "Deliveryselecttypeid", "deliverySelectTypeId", "DeliverySelectTypeId")) === String(id));
//     return master ? read(master, "deliveryselecttype", "Deliveryselecttype", "deliverySelectType", "DeliverySelectType") : "";
//   };

//   useEffect(() => {
//     fetchData();
//     fetchDeliverySelectTypes();
//   }, []);

//   const handleShopToggle = () => {
//     const status = isShopOpen ? "OFF" : "ON";
//     setIsShopOpen(status === "ON");
//     localStorage.setItem("shopStatus", status);
//     window.dispatchEvent(new Event("storage"));
//     Swal.fire({ icon: "success", title: `Shop is now ${status === "ON" ? "OPEN" : "CLOSED"}`, timer: 1500, showConfirmButton: false, background: "#16161a", color: "#fff" });
//   };

//   const handleDownloadExcel = () => {
//     if (!medicines.length) {
//       Swal.fire({ icon: "warning", title: "No data available to download.", background: "#16161a", color: "#fff" });
//       return;
//     }
//     const rows = medicines.map((m) => ({
//       "Medicine ID": m.id, "Medicine Name": m.name, Manufacturer: m.manufacturer,
//       "Unit Price (₹)": m.unitPrice, "Discount (%)": m.discount, Quantity: m.quantity,
//       "Expiry Date": m.expiryDate, "Health Condition (Type)": m.type,
//       "Category (ItemMedicine)": m.itemMedicine, "Medicines Type (Form)": m.medicinesType,
//       "Only Mg Medicine": m.onlyMgMedicine,
//       "Delivery Select Type": getDeliverySelectTypeName(m),
//     }));
//     const worksheet = XLSX.utils.json_to_sheet(rows);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Medicines");
//     XLSX.writeFile(workbook, "AKMedizo_All_Medicines.xlsx");
//   };

//   const handleExcelUpload = async (event) => {
//     const file = event.target.files?.[0];
//     if (!file) return;
//     setUploading(true);
//     const formData = new FormData();
//     formData.append("file", file);
//     try {
//       const response = await axios.post(`${API_BASE}/UploadExcel`, formData);
//       if (response.status === 200 || response.data?.success) {
//         await Swal.fire({ icon: "success", title: "Excel uploaded successfully", background: "#16161a", color: "#fff" });
//         await fetchData();
//       } else {
//         Swal.fire({ icon: "error", title: "Upload failed", text: response.data?.message || "Unexpected server response", background: "#16161a", color: "#fff" });
//       }
//     } catch (error) {
//       Swal.fire({ icon: "error", title: "Excel upload failed", text: error.response?.data?.message || error.response?.data?.error || error.message, background: "#16161a", color: "#fff" });
//     } finally {
//       setUploading(false);
//       event.target.value = "";
//     }
//   };

//   const openDetailsModal = (medicine) => {
//     setSelectedMedDetails({ ...medicine });
//     setShowDetailsModal(true);
//   };

//   const openEditModal = (medicine) => {
//     setCurrentMed({
//       ...emptyMedicine,
//       ...medicine,
//       id: medicine.id,
//       expiryDate: normalizeDate(medicine.expiryDate),
//       image: medicine.image || "",
//     });
//     setShowEditModal(true);
//   };

//   const handleEditImageChange = (event) => {
//     const file = event.target.files?.[0];
//     if (!file) return;
//     if (!file.type.startsWith("image/")) {
//       Swal.fire({ icon: "warning", title: "Please select an image file", background: "#16161a", color: "#fff" });
//       event.target.value = "";
//       return;
//     }
//     const reader = new FileReader();
//     reader.onload = () => setCurrentMed((prev) => ({ ...prev, image: String(reader.result || "") }));
//     reader.onerror = () => Swal.fire({ icon: "error", title: "Unable to read image", background: "#16161a", color: "#fff" });
//     reader.readAsDataURL(file);
//   };

//   const handleUpdateSubmit = async (event) => {
//     event.preventDefault();
//     if (!currentMed.id) {
//       Swal.fire({ icon: "error", title: "Medicine ID is missing", text: "The selected medicine cannot be updated without its ID.", background: "#16161a", color: "#fff" });
//       return;
//     }
//     const name = String(currentMed.name || "").trim();
//     const price = Number(currentMed.unitPrice);
//     const discount = Number(currentMed.discount || 0);
//     const quantity = Number(currentMed.quantity);
//     const expiryDate = toApiDate(currentMed.expiryDate);
//     if (!name || !Number.isFinite(price) || price < 0 || !Number.isFinite(discount) || discount < 0 || discount > 100 || !Number.isInteger(quantity) || quantity < 0 || !/^\d{2}\/\d{2}\/\d{4}$/.test(expiryDate)) {
//       Swal.fire({ icon: "warning", title: "Please check the entered values", text: "Name, price, discount (0–100), quantity and expiry date must be valid.", background: "#16161a", color: "#fff" });
//       return;
//     }

//     const id = Number(currentMed.id) || currentMed.id;
//     const manufacturer = String(currentMed.manufacturer || "").trim();
//     const image = currentMed.image || ""; // If no new image was selected, keep the existing image value.
//     const itemMedicine = String(currentMed.itemMedicine || "").trim();
//     const type = String(currentMed.type || "").trim();
//     const medicinesType = String(currentMed.medicinesType || "").trim();
//     const onlyMgMedicine = String(currentMed.onlyMgMedicine || "").trim();
//     const deliverySelectTypeId = currentMed.deliverySelectTypeId === "" || currentMed.deliverySelectTypeId == null
//       ? null
//       : Number(currentMed.deliverySelectTypeId) || currentMed.deliverySelectTypeId;
//     const selectedDeliveryType = deliverySelectTypes.find((item) =>
//       String(read(item, "deliveryselecttypeid", "Deliveryselecttypeid", "deliverySelectTypeId", "DeliverySelectTypeId")) === String(currentMed.deliverySelectTypeId)
//     );
//     const deliverySelectType = String(
//       selectedDeliveryType
//         ? read(selectedDeliveryType, "deliveryselecttype", "Deliveryselecttype", "deliverySelectType", "DeliverySelectType")
//         : currentMed.deliverySelectType || ""
//     ).trim();
//     const payload = {
//       id, Id: id,
//       name, Name: name,
//       manufacturer, Manufacturer: manufacturer,
//       unitPrice: price, UnitPrice: price,
//       discount, Discount: discount,
//       quantity, Quantity: quantity,
//       expiryDate, ExpiryDate: expiryDate,
//       image, Image: image,
//       itemMedicine, ItemMedicine: itemMedicine,
//       type, Type: type,
//       medicinesType, MedicinesType: medicinesType,
//       onlyMgMedicine, OnlyMgMedicine: onlyMgMedicine, ONlyMgMEDICINE: onlyMgMedicine,
//       deliveryselecttypeid: deliverySelectTypeId,
//       Deliveryselecttypeid: deliverySelectTypeId,
//       deliverySelectTypeId: deliverySelectTypeId,
//       DeliverySelectTypeId: deliverySelectTypeId,
//       deliveryselecttype: deliverySelectType,
//       Deliveryselecttype: deliverySelectType,
//       deliverySelectType: deliverySelectType,
//       DeliverySelectType: deliverySelectType,
//       status: 1, Status: 1,
//     };

//     setSaving(true);
//     try {
//       const response = await axios.put(`${API_BASE}/UpdateMedicine`, payload, { headers: { "Content-Type": "application/json" } });
//       if (response.status === 200 || response.status === 204) {
//         setShowEditModal(false);
//         await fetchData();
//         Swal.fire({ icon: "success", title: "Medicine updated successfully", background: "#16161a", color: "#fff" });
//       } else {
//         throw new Error(response.data?.message || "The server did not confirm the update.");
//       }
//     } catch (error) {
//       console.error("Update medicine error:", error.response?.data || error);
//       const serverData = error.response?.data;
//       const errorMessage = typeof serverData === "string" ? serverData : serverData?.message || serverData?.title || (serverData?.errors ? JSON.stringify(serverData.errors) : error.message);
//       Swal.fire({ icon: "error", title: "Update failed", text: errorMessage, background: "#16161a", color: "#fff" });
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (id, name) => {
//     if (!id) {
//       Swal.fire({ icon: "error", title: "Medicine ID is missing", background: "#16161a", color: "#fff" });
//       return;
//     }
//     const result = await Swal.fire({ title: `Delete "${name}"?`, text: "This action cannot be undone.", icon: "warning", showCancelButton: true, confirmButtonColor: "#d33", cancelButtonColor: "#3085d6", confirmButtonText: "Yes, delete it", background: "#16161a", color: "#fff" });
//     if (!result.isConfirmed) return;
//     try {
//       await axios.delete(`${API_BASE}/DeleteMedicine/${id}`);
//       setMedicines((previous) => previous.filter((medicine) => String(medicine.id) !== String(id)));
//       Swal.fire({ icon: "success", title: "Medicine deleted", background: "#16161a", color: "#fff" });
//     } catch (error) {
//       Swal.fire({ icon: "error", title: "Delete failed", text: error.response?.data?.message || error.message, background: "#16161a", color: "#fff" });
//     }
//   };

//   const filteredMedicines = useMemo(() => medicines.filter((medicine) => String(medicine.name || "").toLowerCase().includes(searchTerm.toLowerCase().trim())), [medicines, searchTerm]);
//   const totalPages = Math.ceil(filteredMedicines.length / pageSize);
//   const safePage = Math.min(currentPage, Math.max(totalPages, 1));
//   const paginatedMedicines = filteredMedicines.slice((safePage - 1) * pageSize, safePage * pageSize);

//   return (
//     <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#121212" }}>
//       <aside style={{ width: 280, backgroundColor: "#16161a", padding: "24px 16px", position: "fixed", height: "100vh", zIndex: 100, overflowY: "auto", borderRight: "1px solid #232329" }}>
//         <div className="brand mb-4 px-2 d-flex align-items-center">
//           <img src="/AKMedizostore.png" alt="AKMedizo logo" width="36" className="me-2" />
//           <h5 className="m-0 text-white fw-bold" style={{ letterSpacing: "0.5px" }}>AKMedizo <span className="text-success" style={{ fontSize: 11 }}>Admin</span></h5>
//         </div>
//         <div className="px-2 mb-4">
//           <button type="button" onClick={handleShopToggle} className="w-100 p-2 rounded d-flex align-items-center justify-content-between" style={{ cursor: "pointer", backgroundColor: "#1e1e24", border: "1px solid #2d2d37", color: "white" }}>
//             <span className="d-flex flex-column text-start"><small style={{ fontSize: 10, color: "#8a8a98", fontWeight: 600, textTransform: "uppercase" }}>Store Status</small><strong style={{ fontSize: 13 }}>{isShopOpen ? "Open for Orders" : "Closed / Offline"}</strong></span>
//             <i className={`fas ${isShopOpen ? "fa-toggle-on text-success" : "fa-toggle-off text-danger"}`} style={{ fontSize: 24 }} />
//           </button>
//         </div>
//         <div className="d-flex flex-column gap-1">
//           <span className="px-3 text-uppercase fw-bold text-muted" style={{ fontSize: 10, letterSpacing: 1 }}>Core Navigation</span>
//           <Link to="/deshboardpanel" className={getNavLinkClass("/deshboardpanel")}><i className="fas fa-chart-pie" /><span>Dashboard Matrix</span></Link>
//           <hr style={{ borderTop: "1px solid #232329", margin: "12px 0" }} />
//           <div>
//             <button type="button" onClick={() => setMasterDropdownOpen((v) => !v)} className="btn btn-link text-decoration-none text-white-50 w-100 d-flex align-items-center justify-content-between px-3 py-2" style={{ fontSize: 13.5 }}><span><i className="fas fa-sliders-h me-3" />Master Config</span><i className={`fas fa-chevron-right ${masterDropdownOpen ? "rotate-90" : ""}`} /></button>
//             {masterDropdownOpen && <div className="ms-3 d-flex flex-column" style={{ fontSize: 13 }}>
//               <Link to="/adminissuetype" className={getSubLinkClass("/adminissuetype")}>Add Item Type</Link><Link to="/adminmasterassignedto" className={getSubLinkClass("/adminmasterassignedto")}>AddAssignedTO</Link><Link to="/addadmintypes" className={getSubLinkClass("/addadmintypes")}>AddAdminTypes</Link><Link to="/languagematerpanels" className={getSubLinkClass("/languagematerpanels")}>Language Master</Link><Link to="/statenamemasters" className={getSubLinkClass("/statenamemasters")}>StateName Master</Link><Link to="/citynamemasters" className={getSubLinkClass("/citynamemasters")}>CityName Master</Link><Link to="/addaccountmastertypes" className={getSubLinkClass("/addaccountmastertypes")}>Accountant Master Types</Link><Link to="/masterdeliveryselecttypes" className={getSubLinkClass("/masterdeliveryselecttypes")}>MasterDeliverySelectTypes</Link>
//             </div>}
//           </div>
//           <div>
//             <button type="button" onClick={() => setListsDropdownOpen((v) => !v)} className="btn btn-link text-decoration-none text-white-50 w-100 d-flex align-items-center justify-content-between px-3 py-2" style={{ fontSize: 13.5 }}><span><i className="fas fa-boxes me-3" />Operations Registry</span><i className={`fas fa-chevron-right ${listsDropdownOpen ? "rotate-90" : ""}`} /></button>
//             {listsDropdownOpen && <div className="ms-3 d-flex flex-column">
//               {[
//                 ["/adminmediciationtrackers", "Mediciationtrackers"], ["/admintestreportss", "AdminTestReports"], ["/adminhealthhistorys", "AdminHelathHistory"], ["/adminmonthlyprogresses", "AdminMonthlyProgress"], ["/adminprescriptions", "AdminPrescriptions"], ["/adminhistorymanagers", "AdminHistoryManager"], ["/adminhelpsupports", "AdminHelpSupport"], ["/adminandcustomerofferapps", "AdminLabTest"], ["/deshboardpanel", "Dashboard"], ["/customerlists", "CustomerLIST"], ["/adminFeedbackcustomerlists", "Feedback List"], ["/adminloginlists", "Admin Login List"], ["/adminUnavailableMedicines", "UnavailableMedicineList"], ["/adminbankselectdetailss", "bankselectMaster"], ["/admincreditdetails", "BankCreditAmountDetails"], ["/adminregisterationform", "Registration Form"], ["/adminLivenessimageLists", "LivenessimageList"], ["/admincustomerticketraiselist", "customerticketraiselist"], ["/customer-bankdetailsrefund", "Bank Details RefundList"], ["/customerdeliveryaddresslist", "Customer_DeliveryAddressList"], ["/adminlivetracker", "Livetracker"], ["/doctor_patientdetailslists", "Doctor_PatientdetailsLists"], ["/hrdatalists", "HiringDATALIst"], ["/qrcodeupload", "qrcodeupload"], ["/accountmanagerplanelists", "AccountantManagerPanelLists"], ["/happyclients", "HappyClients"],
//               ].map(([path, label]) => <Link key={path} to={path} className="btn btn-outline-success w-100 mb-2 text-start">{label}</Link>)}
//             </div>}
//           </div>
//           <div className="mt-4 pt-3" style={{ borderTop: "1px solid #232329" }}><button type="button" onClick={() => navigate("/header")} className="btn btn-link text-start text-danger text-decoration-none w-100"><i className="fas fa-sign-out-alt me-3" />LogOut</button></div>
//         </div>
//       </aside>

//       <main style={{ flex: 1, marginLeft: 280, padding: 30, minWidth: 0 }}>
//         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 text-white">
//           <h2 className="mb-0">Medicines Management</h2>
//           <div className="d-flex flex-wrap align-items-center gap-2">
//             <label className={`btn btn-success btn-sm px-2 mb-0 d-flex align-items-center gap-2 ${uploading ? "disabled" : ""}`} style={{ cursor: uploading ? "not-allowed" : "pointer" }}>{uploading ? "Uploading..." : "Upload All Medicine"}{uploading ? <span className="spinner-border spinner-border-sm" /> : <i className="fa-solid fa-upload" />}<input type="file" accept=".xlsx,.xls" hidden disabled={uploading} onChange={handleExcelUpload} /></label>
//             <button type="button" onClick={handleDownloadExcel} className="btn btn-info btn-sm px-2 text-white fw-bold">Download All Medicine <i className="fa-solid fa-download" /></button>
//             <Link to="/deshboardpanel/medicines" className="btn btn-success btn-sm px-4">Add Medicine</Link>
//           </div>
//         </div>
//         <input className="form-control mb-4 bg-dark text-white border-secondary" placeholder="Search All Medicines..." value={searchTerm} onChange={(event) => { setSearchTerm(event.target.value); setCurrentPage(1); }} />
//         <div className="table-responsive bg-dark rounded border border-secondary">
//                  {/* <td className="text-center text-nowrap"><button type="button" className="btn btn-sm btn-outline-info me-1" onClick={() => openDetailsModal(med)}>Details</button><button type="button" className="btn btn-sm btn-outline-primary me-1" onClick={() => openEditModal(med)}>Edit</button><button type="button" className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(med.id, med.name)}>Del</button></td> */}
// {/* <th style={{ backgroundColor: "red" }}>Manufacturer</th>    =  <td>{med.manufacturer}</td> */}
//       <table className="table table-dark table-hover mb-0" style={{ fontSize: 13 }}>
            
//             <thead className="table-secondary text-dark "><tr><th>Name</th>
//             {/* <th>Manufacturer</th> */}
//             <th>Price</th><th>Discount</th><th>Qty</th><th>Expiry</th><th>Category</th><th>Type</th><th>MedType</th><th>Mg Info</th><th>Delivery Select Type</th><th>Image</th><th className="text-center">Action</th></tr></thead>
//             <tbody>
//               {loading ? <tr><td colSpan="13" className="text-center p-5">Loading...</td></tr> : paginatedMedicines.length === 0 ? <tr><td colSpan="13" className="text-center p-5 text-white-50">No medicines found. Upload Excel or add a medicine.</td></tr> : paginatedMedicines.map((med) => {
//                 const imageUrl = getImageUrl(med.image);
//                 return <tr key={String(med.id)}>
//                   <td className="text-info fw-bold">{med.name}</td>
//                   {/* <td>{med.manufacturer}</td> */}
//                   <td>₹{med.unitPrice}</td><td className="text-warning">{med.discount}%</td><td><span className={`badge ${Number(med.quantity) > 0 ? "bg-primary" : "bg-danger"}`}>{med.quantity}</span></td>
//                   <td>{med.expiryDate}</td>
//                   <td>{med.itemMedicine}</td><td>{med.type}</td><td className="text-success">{med.medicinesType}</td><td>{med.onlyMgMedicine}</td><td>{getDeliverySelectTypeName(med) || "—"}</td>
//                   <td>{imageUrl ? <img src={imageUrl} alt={med.name || "Medicine"} style={{ width: 45, height: 45, objectFit: "cover", borderRadius: 4, border: "1px solid #555" }} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/822/822148.png"; }} /> : <span style={{ fontSize: 11, color: "#888" }}>No Image</span>}</td>
//                   <td className="text-center text-nowrap"><button type="button" className="btn btn-sm btn-outline-info me-1" onClick={() => openDetailsModal(med)}>Details</button><button type="button" className="btn btn-sm btn-outline-primary me-1" onClick={() => openEditModal(med)}>Edit</button><button type="button" className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(med.id, med.name)}>Del</button></td>
//                 </tr>;
//               })}
//             </tbody>
//           </table>
//         </div>
//         <div className="d-flex justify-content-between align-items-center mt-3 text-white-50"><small>Showing {paginatedMedicines.length} of {filteredMedicines.length} results</small><div className="btn-group"><button type="button" className="btn btn-sm btn-outline-success" disabled={safePage <= 1} onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}>Prev</button><button type="button" className="btn btn-sm btn-success" disabled>{safePage} / {totalPages || 1}</button><button type="button" className="btn btn-sm btn-outline-success" disabled={safePage >= totalPages || totalPages === 0} onClick={() => setCurrentPage((p) => p + 1)}>Next</button></div></div>
//       </main>

//       {/* MEDICINE DETAILS MODAL */}
//       {showDetailsModal && selectedMedDetails && <div role="dialog" aria-modal="true" aria-label="Medicine details" onClick={(event) => { if (event.target === event.currentTarget) setShowDetailsModal(false); }} style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.85)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000, padding: 15 }}>
//         <div className="bg-dark p-4 rounded border border-secondary" style={{ width: "min(500px, 100%)", maxHeight: "90vh", overflowY: "auto", color: "white" }}>
//           <h4 className="text-info mb-3 text-center">Medicine Complete Details</h4>
//           {getImageUrl(selectedMedDetails.image) && <div className="text-center mb-3"><img src={getImageUrl(selectedMedDetails.image)} alt={selectedMedDetails.name || "Medicine"} style={{ maxWidth: 110, maxHeight: 110, objectFit: "contain" }} /></div>}
//           <div className="d-flex flex-column gap-2" style={{ fontSize: 14 }}>
//             <div><strong>Medicine ID:</strong> {selectedMedDetails.id || "—"}</div><div><strong>Name:</strong> {selectedMedDetails.name || "—"}</div><div><strong>Manufacturer:</strong> {selectedMedDetails.manufacturer || "—"}</div><div><strong>Unit Price:</strong> ₹{selectedMedDetails.unitPrice ?? 0}</div><div><strong>Discount:</strong> {selectedMedDetails.discount ?? 0}%</div><div><strong>Quantity:</strong> {selectedMedDetails.quantity ?? 0}</div><div><strong>Expiry Date:</strong> {normalizeDate(selectedMedDetails.expiryDate) || "—"}</div><div><strong>Category (ItemMedicine):</strong> {selectedMedDetails.itemMedicine || "—"}</div><div><strong>Type:</strong> {selectedMedDetails.type || "—"}</div><div><strong>Medicines Type:</strong> {selectedMedDetails.medicinesType || "—"}</div><div><strong>Only Mg Medicine:</strong> {selectedMedDetails.onlyMgMedicine || "—"}</div><div><strong>Delivery Select Type:</strong> {getDeliverySelectTypeName(selectedMedDetails) || "—"}</div>
//           </div>
//           <div className="d-flex justify-content-end mt-4"><button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowDetailsModal(false)}>Close</button></div>
//         </div>
//       </div>}

//       {/* UPDATE MEDICINE MODAL */}
//       {showEditModal && <div role="dialog" aria-modal="true" aria-label="Update medicine" onClick={(event) => { if (event.target === event.currentTarget && !saving) setShowEditModal(false); }} style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.85)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000, padding: 15 }}>
//         <div className="bg-dark p-4 rounded border border-secondary" style={{ width: "min(700px, 100%)", maxHeight: "90vh", overflowY: "auto", color: "white" }}>
//           <h4 className="text-primary mb-4 text-center">Update Medicine Details</h4>
//           <form onSubmit={handleUpdateSubmit}>
//             <div className="row">
//               <div className="col-md-6 mb-3"><label className="small text-white-50">Medicine Name*</label><input type="text" className="form-control bg-dark text-white border-secondary" value={currentMed.name} onChange={(e) => setCurrentMed((p) => ({ ...p, name: e.target.value }))} required /></div>
//               <div className="col-md-6 mb-3"><label className="small text-white-50">Manufacturer*</label><input type="text" className="form-control bg-dark text-white border-secondary" value={currentMed.manufacturer} onChange={(e) => setCurrentMed((p) => ({ ...p, manufacturer: e.target.value }))} required /></div>
//               <div className="col-md-4 mb-3"><label className="small text-white-50">Unit Price*</label><input type="number" min="0" step="any" className="form-control bg-dark text-white border-secondary" value={currentMed.unitPrice} onChange={(e) => setCurrentMed((p) => ({ ...p, unitPrice: e.target.value }))} required /></div>
//               <div className="col-md-4 mb-3"><label className="small text-white-50">Discount (%)</label><input type="number" min="0" max="100" step="any" className="form-control bg-dark text-white border-secondary" value={currentMed.discount} onChange={(e) => setCurrentMed((p) => ({ ...p, discount: e.target.value }))} /></div>
//               <div className="col-md-4 mb-3"><label className="small text-white-50">Quantity*</label><input type="number" min="0" step="1" className="form-control bg-dark text-white border-secondary" value={currentMed.quantity} onChange={(e) => setCurrentMed((p) => ({ ...p, quantity: e.target.value }))} required /></div>
//               <div className="col-md-4 mb-3"><label className="small text-white-50">Type*</label><select className="form-select bg-dark text-white border-secondary" value={currentMed.type} onChange={(e) => setCurrentMed((p) => ({ ...p, type: e.target.value }))} required><option value="">Select</option>{["Medicines", "Personal Care", "Health Conditions", "Vitamins & Supplements", "Diabetes Care", "HealthCare Devices", "Homeopathic Medicine", "Health Guide"].map((type) => <option key={type} value={type}>{type}</option>)}</select></div>
//               <div className="col-md-4 mb-3"><label className="small text-white-50">Medicine Type*</label><input type="text" className="form-control bg-dark text-white border-secondary" value={currentMed.medicinesType} onChange={(e) => setCurrentMed((p) => ({ ...p, medicinesType: e.target.value }))} required /></div>
//               <div className="col-md-4 mb-3"><label className="small text-white-50">Category*</label><input type="text" className="form-control bg-dark text-white border-secondary" value={currentMed.itemMedicine} onChange={(e) => setCurrentMed((p) => ({ ...p, itemMedicine: e.target.value }))} required /></div>
//               <div className="col-md-4 mb-3"><label className="small text-white-50">Delivery Select Type</label><select className="form-select bg-dark text-white border-secondary" value={currentMed.deliverySelectTypeId ?? ""} onChange={(e) => { const selectedId = e.target.value; const selectedItem = deliverySelectTypes.find((item) => String(read(item, "deliveryselecttypeid", "Deliveryselecttypeid", "deliverySelectTypeId", "DeliverySelectTypeId")) === String(selectedId)); setCurrentMed((p) => ({ ...p, deliverySelectTypeId: selectedId, deliverySelectType: selectedItem ? read(selectedItem, "deliveryselecttype", "Deliveryselecttype", "deliverySelectType", "DeliverySelectType") : "" })); }}><option value="">Select Delivery Type</option>{currentMed.deliverySelectTypeId !== "" && !deliverySelectTypes.some((item) => String(read(item, "deliveryselecttypeid", "Deliveryselecttypeid", "deliverySelectTypeId", "DeliverySelectTypeId")) === String(currentMed.deliverySelectTypeId)) && <option value={currentMed.deliverySelectTypeId}>{currentMed.deliverySelectType || `Delivery Type ${currentMed.deliverySelectTypeId}`}</option>}{deliverySelectTypes.map((item) => { const optionId = read(item, "deliveryselecttypeid", "Deliveryselecttypeid", "deliverySelectTypeId", "DeliverySelectTypeId"); const optionName = read(item, "deliveryselecttype", "Deliveryselecttype", "deliverySelectType", "DeliverySelectType"); return <option key={String(optionId)} value={optionId}>{optionName}</option>; })}</select></div>
//               <div className="col-md-4 mb-3"><label className="small text-white-50">Only Mg Medicine</label><input type="text" className="form-control bg-dark text-white border-secondary" value={currentMed.onlyMgMedicine} onChange={(e) => setCurrentMed((p) => ({ ...p, onlyMgMedicine: e.target.value }))} /></div>
//               <div className="col-md-4 mb-3"><label className="small text-white-50">Expiry Date*</label><input type="date" className="form-control bg-dark text-white border-secondary" value={toInputDate(currentMed.expiryDate)} onChange={(e) => setCurrentMed((p) => ({ ...p, expiryDate: e.target.value }))} required /></div>
//               <div className="col-md-4 mb-3"><label className="small text-white-50">Upload Image</label><input type="file" accept="image/*" className="form-control bg-dark text-white border-secondary" onChange={handleEditImageChange} /><small className="text-white-50">Leave empty to keep the existing image.</small></div>
//             </div>
//             <div className="d-flex justify-content-end gap-2 mt-3"><button type="button" className="btn btn-secondary btn-sm" disabled={saving} onClick={() => setShowEditModal(false)}>Cancel</button><button type="submit" className="btn btn-primary btn-sm" disabled={saving}>{saving ? <><span className="spinner-border spinner-border-sm me-2" />Saving...</> : "Save Changes"}</button></div>
//           </form>
//         </div>
//       </div>}
//     </div>
//   );
// }



//3/


import "../styles/deshboards.css";
import "../styles/noscroll.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { useState, useEffect, useMemo } from "react";
import * as XLSX from "xlsx";
import Swal from "sweetalert2";

const API_BASE = "https://ecommerencesite.onrender.com/api/MEDICINE";
const IMAGE_BASE = "https://ecommerencesite.onrender.com/uploads/";

const read = (obj, ...keys) => {
  for (const key of keys) {
    const value = obj?.[key];
    if (value !== undefined && value !== null) return value;
  }
  return "";
};

const normalizeDate = (value) => {
  if (!value) return "";
  const text = String(value).trim();
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(text)) return text;
  const datePart = text.split("T")[0];
  if (/^\d{4}-\d{2}-\d{2}$/.test(datePart)) {
    const [year, month, day] = datePart.split("-");
    return `${day}/${month}/${year}`;
  }
  return text;
};

const toInputDate = (value) => {
  const text = normalizeDate(value);
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(text)) {
    const [day, month, year] = text.split("/");
    return `${year}-${month}-${day}`;
  }
  return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : "";
};

const toApiDate = (value) => {
  const text = String(value || "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    const [year, month, day] = text.split("-");
    return `${day}/${month}/${year}`;
  }
  return normalizeDate(text);
};

const unwrapList = (value, depth = 0) => {
  if (Array.isArray(value)) return value;
  if (!value || typeof value !== "object" || depth > 6) return [];
  const keys = ["$values", "data", "Data", "result", "Result", "list", "List", "items", "Items", "lsTmedicines", "listMedicine", "medicines", "Medicines", "medicineList", "MedicineList"];
  for (const key of keys) {
    if (value[key] !== undefined && value[key] !== value) {
      const found = unwrapList(value[key], depth + 1);
      if (found.length || Array.isArray(value[key])) return found;
    }
  }
  // API may return one medicine record directly.
  if (read(value, "name", "Name", "medicineId", "MedicineId", "medicineid") !== "") return [value];
  return [];
};

const normalizeMedicine = (m) => ({
  id: read(m, "id", "Id", "medicineId", "MedicineId", "_id"),
  name: read(m, "name", "Name"),
  manufacturer: read(m, "manufacturer", "Manufacturer"),
  unitPrice: read(m, "unitPrice", "UnitPrice", "price", "Price") ?? 0,
  discount: read(m, "discount", "Discount") ?? 0,
  quantity: read(m, "quantity", "Quantity") ?? 0,
  expiryDate: normalizeDate(read(m, "expiryDate", "ExpiryDate")),
  image: read(m, "image", "Image"),
  itemMedicine: read(m, "itemMedicine", "ItemMedicine"),
  type: read(m, "type", "Type"),
  medicinesType: read(m, "medicinesType", "MedicinesType"),
  onlyMgMedicine: read(m, "onlyMgMedicine", "OnlyMgMedicine", "ONlyMgMEDICINE", "oNlyMgMEDICINE", "ONLYMGMEDICINE"),
  deliverySelectTypeId: read(m, "deliveryselecttypeid", "Deliveryselecttypeid", "deliverySelectTypeId", "DeliverySelectTypeId", "DeliverySelectTypeID"),
  deliverySelectType: read(m, "deliveryselecttype", "Deliveryselecttype", "deliverySelectType", "DeliverySelectType", "deliveryselecttypename", "Deliveryselecttypename"),
});

const getImageUrl = (image) => {
  if (!image || String(image).includes("placeholder.com")) return "";
  const value = String(image).trim();
  if (/^(data:image|https?:\/\/|blob:)/i.test(value)) return value;
  const cleanName = value.replace(/^uploads[\\/]/i, "").replace(/^\/+/, "");
  return `${IMAGE_BASE}${cleanName.split("/").map(encodeURIComponent).join("/")}`;
};

const emptyMedicine = {
  id: "", name: "", manufacturer: "", unitPrice: "", discount: "", quantity: "",
  expiryDate: "", image: "", itemMedicine: "", type: "", medicinesType: "", onlyMgMedicine: "",
  deliverySelectTypeId: "", deliverySelectType: "",
};

export default function DeshboardPanel() {
  const navigate = useNavigate();
  const location = useLocation();
  const [medicines, setMedicines] = useState([]);
  const [deliverySelectTypes, setDeliverySelectTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [isShopOpen, setIsShopOpen] = useState(localStorage.getItem("shopStatus") !== "OFF");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [masterDropdownOpen, setMasterDropdownOpen] = useState(false);
  const [listsDropdownOpen, setListsDropdownOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 7;
  const [showEditModal, setShowEditModal] = useState(false);
  const [currentMed, setCurrentMed] = useState(emptyMedicine);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedMedDetails, setSelectedMedDetails] = useState(null);

  const getNavLinkClass = (path) => `d-flex align-items-center gap-3 px-3 py-2 rounded text-decoration-none ${location.pathname === path ? "bg-success text-white fw-bold shadow-sm" : "text-white-50 hover-sidebar-menu"}`;
  const getSubLinkClass = (path) => `position-relative d-block py-2 ps-4 text-decoration-none ${location.pathname === path ? "text-success fw-bold" : "text-white-50 hover-text-white"}`;

  const fetchData = async () => {
    setLoading(true);
    setLoadError("");
    try {
      // Render free services can take time to wake up; timeout prevents an endless spinner.
      const response = await axios.get(`${API_BASE}/AllListMedicineProduct`, {
        timeout: 45000,
        headers: { Accept: "application/json" },
      });
      const data = unwrapList(response.data);
      console.info("AllListMedicineProduct HTTP:", response.status, "records:", data.length, "response:", response.data);
      setMedicines(data.map(normalizeMedicine));
      if (!data.length) {
        setLoadError("API responded, but no medicine list was found in its response. Check the API response format.");
      }
    } catch (error) {
      console.error("Fetch medicines failed:", error.response?.data || error);
      const message = error.code === "ECONNABORTED"
        ? "Medicine API timed out. The server may be sleeping or the endpoint is not responding. Please retry."
        : error.response?.data?.message || error.response?.data?.title || error.message || "Unable to load medicine list.";
      setMedicines([]);
      setLoadError(message);
    } finally {
      setLoading(false);
    }
  };

  const fetchDeliverySelectTypes = async () => {
    try {
      const response = await axios.get(`${API_BASE}/GetAllMasterDeliveryselecttypes`);
      const data = Array.isArray(response.data)
        ? response.data
        : response.data?.data || response.data?.result || response.data?.$values || response.data?.list || response.data?.lsTmasterdeliveryselecttypes || response.data?.listMasterDeliveryselecttype || response.data?.masterDeliveryselecttypes || [];
      setDeliverySelectTypes(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Delivery select type master list failed:", error);
      setDeliverySelectTypes([]);
    }
  };

  const getDeliverySelectTypeName = (medicine) => {
    const directName = read(medicine, "deliverySelectType", "Deliveryselecttype", "deliveryselecttype", "DeliverySelectType");
    if (directName) return directName;
    const id = read(medicine, "deliverySelectTypeId", "deliveryselecttypeid", "Deliveryselecttypeid", "DeliverySelectTypeId");
    const master = deliverySelectTypes.find((item) => String(read(item, "deliveryselecttypeid", "Deliveryselecttypeid", "deliverySelectTypeId", "DeliverySelectTypeId")) === String(id));
    return master ? read(master, "deliveryselecttype", "Deliveryselecttype", "deliverySelectType", "DeliverySelectType") : "";
  };

  useEffect(() => {
    fetchData();
    fetchDeliverySelectTypes();
    // Reload when navigating back to the medicines dashboard after creating a medicine.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const handleShopToggle = () => {
    const status = isShopOpen ? "OFF" : "ON";
    setIsShopOpen(status === "ON");
    localStorage.setItem("shopStatus", status);
    window.dispatchEvent(new Event("storage"));
    Swal.fire({ icon: "success", title: `Shop is now ${status === "ON" ? "OPEN" : "CLOSED"}`, timer: 1500, showConfirmButton: false, background: "#16161a", color: "#fff" });
  };

  const handleDownloadExcel = () => {
    if (!medicines.length) {
      Swal.fire({ icon: "warning", title: "No data available to download.", background: "#16161a", color: "#fff" });
      return;
    }
    const rows = medicines.map((m) => ({
      "Medicine ID": m.id, "Medicine Name": m.name, Manufacturer: m.manufacturer,
      "Unit Price (₹)": m.unitPrice, "Discount (%)": m.discount, Quantity: m.quantity,
      "Expiry Date": m.expiryDate, "Health Condition (Type)": m.type,
      "Category (ItemMedicine)": m.itemMedicine, "Medicines Type (Form)": m.medicinesType,
      "Only Mg Medicine": m.onlyMgMedicine,
      "Delivery Select Type": getDeliverySelectTypeName(m),
    }));
    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Medicines");
    XLSX.writeFile(workbook, "AKMedizo_All_Medicines.xlsx");
  };

  const handleExcelUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const response = await axios.post(`${API_BASE}/UploadExcel`, formData);
      if (response.status === 200 || response.data?.success) {
        await Swal.fire({ icon: "success", title: "Excel uploaded successfully", background: "#16161a", color: "#fff" });
        await fetchData();
      } else {
        Swal.fire({ icon: "error", title: "Upload failed", text: response.data?.message || "Unexpected server response", background: "#16161a", color: "#fff" });
      }
    } catch (error) {
      Swal.fire({ icon: "error", title: "Excel upload failed", text: error.response?.data?.message || error.response?.data?.error || error.message, background: "#16161a", color: "#fff" });
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const openDetailsModal = (medicine) => {
    setSelectedMedDetails({ ...medicine });
    setShowDetailsModal(true);
  };

  const openEditModal = (medicine) => {
    setCurrentMed({
      ...emptyMedicine,
      ...medicine,
      id: medicine.id,
      expiryDate: normalizeDate(medicine.expiryDate),
      image: medicine.image || "",
    });
    setShowEditModal(true);
  };

  const handleEditImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      Swal.fire({ icon: "warning", title: "Please select an image file", background: "#16161a", color: "#fff" });
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setCurrentMed((prev) => ({ ...prev, image: String(reader.result || "") }));
    reader.onerror = () => Swal.fire({ icon: "error", title: "Unable to read image", background: "#16161a", color: "#fff" });
    reader.readAsDataURL(file);
  };

  const handleUpdateSubmit = async (event) => {
    event.preventDefault();
    if (!currentMed.id) {
      Swal.fire({ icon: "error", title: "Medicine ID is missing", text: "The selected medicine cannot be updated without its ID.", background: "#16161a", color: "#fff" });
      return;
    }
    const name = String(currentMed.name || "").trim();
    const price = Number(currentMed.unitPrice);
    const discount = Number(currentMed.discount || 0);
    const quantity = Number(currentMed.quantity);
    const expiryDate = toApiDate(currentMed.expiryDate);
    if (!name || !Number.isFinite(price) || price < 0 || !Number.isFinite(discount) || discount < 0 || discount > 100 || !Number.isInteger(quantity) || quantity < 0 || !/^\d{2}\/\d{2}\/\d{4}$/.test(expiryDate)) {
      Swal.fire({ icon: "warning", title: "Please check the entered values", text: "Name, price, discount (0–100), quantity and expiry date must be valid.", background: "#16161a", color: "#fff" });
      return;
    }

    const id = Number(currentMed.id) || currentMed.id;
    const manufacturer = String(currentMed.manufacturer || "").trim();
    const image = currentMed.image || ""; // If no new image was selected, keep the existing image value.
    const itemMedicine = String(currentMed.itemMedicine || "").trim();
    const type = String(currentMed.type || "").trim();
    const medicinesType = String(currentMed.medicinesType || "").trim();
    const onlyMgMedicine = String(currentMed.onlyMgMedicine || "").trim();
    const deliverySelectTypeId = currentMed.deliverySelectTypeId === "" || currentMed.deliverySelectTypeId == null
      ? null
      : Number(currentMed.deliverySelectTypeId) || currentMed.deliverySelectTypeId;
    const selectedDeliveryType = deliverySelectTypes.find((item) =>
      String(read(item, "deliveryselecttypeid", "Deliveryselecttypeid", "deliverySelectTypeId", "DeliverySelectTypeId")) === String(currentMed.deliverySelectTypeId)
    );
    const deliverySelectType = String(
      selectedDeliveryType
        ? read(selectedDeliveryType, "deliveryselecttype", "Deliveryselecttype", "deliverySelectType", "DeliverySelectType")
        : currentMed.deliverySelectType || ""
    ).trim();
    const payload = {
      id, Id: id,
      name, Name: name,
      manufacturer, Manufacturer: manufacturer,
      unitPrice: price, UnitPrice: price,
      discount, Discount: discount,
      quantity, Quantity: quantity,
      expiryDate, ExpiryDate: expiryDate,
      image, Image: image,
      itemMedicine, ItemMedicine: itemMedicine,
      type, Type: type,
      medicinesType, MedicinesType: medicinesType,
      onlyMgMedicine, OnlyMgMedicine: onlyMgMedicine, ONlyMgMEDICINE: onlyMgMedicine,
      deliveryselecttypeid: deliverySelectTypeId,
      Deliveryselecttypeid: deliverySelectTypeId,
      deliverySelectTypeId: deliverySelectTypeId,
      DeliverySelectTypeId: deliverySelectTypeId,
      deliveryselecttype: deliverySelectType,
      Deliveryselecttype: deliverySelectType,
      deliverySelectType: deliverySelectType,
      DeliverySelectType: deliverySelectType,
      status: 1, Status: 1,
    };

    setSaving(true);
    try {
      const response = await axios.put(`${API_BASE}/UpdateMedicine`, payload, { headers: { "Content-Type": "application/json" } });
      if (response.status === 200 || response.status === 204) {
        setShowEditModal(false);
        await fetchData();
        Swal.fire({ icon: "success", title: "Medicine updated successfully", background: "#16161a", color: "#fff" });
      } else {
        throw new Error(response.data?.message || "The server did not confirm the update.");
      }
    } catch (error) {
      console.error("Update medicine error:", error.response?.data || error);
      const serverData = error.response?.data;
      const errorMessage = typeof serverData === "string" ? serverData : serverData?.message || serverData?.title || (serverData?.errors ? JSON.stringify(serverData.errors) : error.message);
      Swal.fire({ icon: "error", title: "Update failed", text: errorMessage, background: "#16161a", color: "#fff" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!id) {
      Swal.fire({ icon: "error", title: "Medicine ID is missing", background: "#16161a", color: "#fff" });
      return;
    }
    const result = await Swal.fire({ title: `Delete "${name}"?`, text: "This action cannot be undone.", icon: "warning", showCancelButton: true, confirmButtonColor: "#d33", cancelButtonColor: "#3085d6", confirmButtonText: "Yes, delete it", background: "#16161a", color: "#fff" });
    if (!result.isConfirmed) return;
    try {
      await axios.delete(`${API_BASE}/DeleteMedicine/${id}`);
      setMedicines((previous) => previous.filter((medicine) => String(medicine.id) !== String(id)));
      Swal.fire({ icon: "success", title: "Medicine deleted", background: "#16161a", color: "#fff" });
    } catch (error) {
      Swal.fire({ icon: "error", title: "Delete failed", text: error.response?.data?.message || error.message, background: "#16161a", color: "#fff" });
    }
  };

  const filteredMedicines = useMemo(() => medicines.filter((medicine) => String(medicine.name || "").toLowerCase().includes(searchTerm.toLowerCase().trim())), [medicines, searchTerm]);
  useEffect(() => { setCurrentPage(1); }, [searchTerm]);
  const totalPages = Math.ceil(filteredMedicines.length / pageSize);
  const safePage = Math.min(currentPage, Math.max(totalPages, 1));
  const paginatedMedicines = filteredMedicines.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#121212" }}>
      <aside style={{ width: 280, backgroundColor: "#16161a", padding: "24px 16px", position: "fixed", height: "100vh", zIndex: 100, overflowY: "auto", borderRight: "1px solid #232329" }}>
        <div className="brand mb-4 px-2 d-flex align-items-center">
          <img src="/AKMedizostore.png" alt="AKMedizo logo" width="36" className="me-2" />
          <h5 className="m-0 text-white fw-bold" style={{ letterSpacing: "0.5px" }}>AKMedizo <span className="text-success" style={{ fontSize: 11 }}>Admin</span></h5>
        </div>
        <div className="px-2 mb-4">
          <button type="button" onClick={handleShopToggle} className="w-100 p-2 rounded d-flex align-items-center justify-content-between" style={{ cursor: "pointer", backgroundColor: "#1e1e24", border: "1px solid #2d2d37", color: "white" }}>
            <span className="d-flex flex-column text-start"><small style={{ fontSize: 10, color: "#8a8a98", fontWeight: 600, textTransform: "uppercase" }}>Store Status</small><strong style={{ fontSize: 13 }}>{isShopOpen ? "Open for Orders" : "Closed / Offline"}</strong></span>
            <i className={`fas ${isShopOpen ? "fa-toggle-on text-success" : "fa-toggle-off text-danger"}`} style={{ fontSize: 24 }} />
          </button>
        </div>
        <div className="d-flex flex-column gap-1">
          <span className="px-3 text-uppercase fw-bold text-muted" style={{ fontSize: 10, letterSpacing: 1 }}>Core Navigation</span>
          <Link to="/deshboardpanel" className={getNavLinkClass("/deshboardpanel")}><i className="fas fa-chart-pie" /><span>Dashboard Matrix</span></Link>
          <hr style={{ borderTop: "1px solid #232329", margin: "12px 0" }} />
          <div>
            <button type="button" onClick={() => setMasterDropdownOpen((v) => !v)} className="btn btn-link text-decoration-none text-white-50 w-100 d-flex align-items-center justify-content-between px-3 py-2" style={{ fontSize: 13.5 }}><span><i className="fas fa-sliders-h me-3" />Master Config</span><i className={`fas fa-chevron-right ${masterDropdownOpen ? "rotate-90" : ""}`} /></button>
            {masterDropdownOpen && <div className="ms-3 d-flex flex-column" style={{ fontSize: 13 }}>
              <Link to="/adminissuetype" className={getSubLinkClass("/adminissuetype")}>Add Item Type</Link><Link to="/adminmasterassignedto" className={getSubLinkClass("/adminmasterassignedto")}>AddAssignedTO</Link><Link to="/addadmintypes" className={getSubLinkClass("/addadmintypes")}>AddAdminTypes</Link><Link to="/languagematerpanels" className={getSubLinkClass("/languagematerpanels")}>Language Master</Link><Link to="/statenamemasters" className={getSubLinkClass("/statenamemasters")}>StateName Master</Link><Link to="/citynamemasters" className={getSubLinkClass("/citynamemasters")}>CityName Master</Link><Link to="/addaccountmastertypes" className={getSubLinkClass("/addaccountmastertypes")}>Accountant Master Types</Link><Link to="/masterdeliveryselecttypes" className={getSubLinkClass("/masterdeliveryselecttypes")}>MasterDeliverySelectTypes</Link>
            </div>}
          </div>
          <div>
            <button type="button" onClick={() => setListsDropdownOpen((v) => !v)} className="btn btn-link text-decoration-none text-white-50 w-100 d-flex align-items-center justify-content-between px-3 py-2" style={{ fontSize: 13.5 }}><span><i className="fas fa-boxes me-3" />Operations Registry</span><i className={`fas fa-chevron-right ${listsDropdownOpen ? "rotate-90" : ""}`} /></button>
            {listsDropdownOpen && <div className="ms-3 d-flex flex-column">
              {[
                ["/adminmediciationtrackers", "Mediciationtrackers"], ["/admintestreportss", "AdminTestReports"], ["/adminhealthhistorys", "AdminHelathHistory"], ["/adminmonthlyprogresses", "AdminMonthlyProgress"], ["/adminprescriptions", "AdminPrescriptions"], ["/adminhistorymanagers", "AdminHistoryManager"], ["/adminhelpsupports", "AdminHelpSupport"], ["/adminandcustomerofferapps", "AdminLabTest"], ["/deshboardpanel", "Dashboard"], ["/customerlists", "CustomerLIST"], ["/adminFeedbackcustomerlists", "Feedback List"], ["/adminloginlists", "Admin Login List"], ["/adminUnavailableMedicines", "UnavailableMedicineList"], ["/adminbankselectdetailss", "bankselectMaster"], ["/admincreditdetails", "BankCreditAmountDetails"], ["/adminregisterationform", "Registration Form"], ["/adminLivenessimageLists", "LivenessimageList"], ["/admincustomerticketraiselist", "customerticketraiselist"], ["/customer-bankdetailsrefund", "Bank Details RefundList"], ["/customerdeliveryaddresslist", "Customer_DeliveryAddressList"], ["/adminlivetracker", "Livetracker"], ["/doctor_patientdetailslists", "Doctor_PatientdetailsLists"], ["/hrdatalists", "HiringDATALIst"], ["/qrcodeupload", "qrcodeupload"], ["/accountmanagerplanelists", "AccountantManagerPanelLists"], ["/happyclients", "HappyClients"],
              ].map(([path, label]) => <Link key={path} to={path} className="btn btn-outline-success w-100 mb-2 text-start">{label}</Link>)}
            </div>}
          </div>
          <div className="mt-4 pt-3" style={{ borderTop: "1px solid #232329" }}><button type="button" onClick={() => navigate("/header")} className="btn btn-link text-start text-danger text-decoration-none w-100"><i className="fas fa-sign-out-alt me-3" />LogOut</button></div>
        </div>
      </aside>

      <main style={{ flex: 1, marginLeft: 280, padding: 30, minWidth: 0 }}>
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 text-white">
          <h2 className="mb-0">Medicines Management</h2>
          <div className="d-flex flex-wrap align-items-center gap-2">
            <label className={`btn btn-success btn-sm px-2 mb-0 d-flex align-items-center gap-2 ${uploading ? "disabled" : ""}`} style={{ cursor: uploading ? "not-allowed" : "pointer" }}>{uploading ? "Uploading..." : "Upload All Medicine"}{uploading ? <span className="spinner-border spinner-border-sm" /> : <i className="fa-solid fa-upload" />}<input type="file" accept=".xlsx,.xls" hidden disabled={uploading} onChange={handleExcelUpload} /></label>
            <button type="button" onClick={handleDownloadExcel} className="btn btn-info btn-sm px-2 text-white fw-bold">Download All Medicine <i className="fa-solid fa-download" /></button>
            <Link to="/deshboardpanel/medicines" className="btn btn-success btn-sm px-4">Add Medicine</Link>
          </div>
        </div>
        <input className="form-control mb-4 bg-dark text-white border-secondary" placeholder="Search All Medicines..." value={searchTerm} onChange={(event) => { setSearchTerm(event.target.value); setCurrentPage(1); }} />
        <div className="table-responsive bg-dark rounded border border-secondary">
                 {/* <td className="text-center text-nowrap"><button type="button" className="btn btn-sm btn-outline-info me-1" onClick={() => openDetailsModal(med)}>Details</button><button type="button" className="btn btn-sm btn-outline-primary me-1" onClick={() => openEditModal(med)}>Edit</button><button type="button" className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(med.id, med.name)}>Del</button></td> */}
{/* <th style={{ backgroundColor: "red" }}>Manufacturer</th>    =  <td>{med.manufacturer}</td> */}
      <table className="table table-dark table-hover mb-0" style={{ fontSize: 13 }}>
            
            <thead className="table-secondary text-dark "><tr><th>Name</th>
            {/* <th>Manufacturer</th> */}
            <th>Price</th><th>Discount</th><th>Qty</th><th>Expiry</th><th>Category</th><th>Type</th><th>MedType</th><th>Mg Info</th><th>Delivery Select Type</th><th>Image</th><th className="text-center">Action</th></tr></thead>
            <tbody>
              {loading ? <tr><td colSpan="13" className="text-center p-5"><span className="spinner-border spinner-border-sm me-2" role="status" />Loading medicines from server... This may take up to 45 seconds.</td></tr> : loadError ? <tr><td colSpan="13" className="text-center p-4 text-warning"><div className="mb-2">{loadError}</div><button type="button" className="btn btn-sm btn-outline-warning" onClick={fetchData}>Retry Load Medicines</button></td></tr> : paginatedMedicines.length === 0 ? <tr><td colSpan="13" className="text-center p-5 text-white-50">No medicines found. Upload Excel or add a medicine.</td></tr> : paginatedMedicines.map((med) => {
                const imageUrl = getImageUrl(med.image);
                return <tr key={String(med.id)}>
                  <td className="text-info fw-bold">{med.name}</td>
                  {/* <td>{med.manufacturer}</td> */}
                  <td>₹{med.unitPrice}</td><td className="text-warning">{med.discount}%</td><td><span className={`badge ${Number(med.quantity) > 0 ? "bg-primary" : "bg-danger"}`}>{med.quantity}</span></td>
                  <td>{med.expiryDate}</td>
                  <td>{med.itemMedicine}</td><td>{med.type}</td><td className="text-success">{med.medicinesType}</td><td>{med.onlyMgMedicine}</td><td>{getDeliverySelectTypeName(med) || "—"}</td>
                  <td>{imageUrl ? <img src={imageUrl} alt={med.name || "Medicine"} style={{ width: 45, height: 45, objectFit: "cover", borderRadius: 4, border: "1px solid #555" }} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/822/822148.png"; }} /> : <span style={{ fontSize: 11, color: "#888" }}>No Image</span>}</td>
                  <td className="text-center text-nowrap"><button type="button" className="btn btn-sm btn-outline-info me-1" onClick={() => openDetailsModal(med)}>Details</button><button type="button" className="btn btn-sm btn-outline-primary me-1" onClick={() => openEditModal(med)}>Edit</button><button type="button" className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(med.id, med.name)}>Del</button></td>
                </tr>;
              })}
            </tbody>
          </table>
        </div>
        <div className="d-flex justify-content-between align-items-center mt-3 text-white-50"><small>Showing {paginatedMedicines.length} of {filteredMedicines.length} results</small><div className="btn-group"><button type="button" className="btn btn-sm btn-outline-success" disabled={safePage <= 1} onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}>Prev</button><button type="button" className="btn btn-sm btn-success" disabled>{safePage} / {totalPages || 1}</button><button type="button" className="btn btn-sm btn-outline-success" disabled={safePage >= totalPages || totalPages === 0} onClick={() => setCurrentPage((p) => p + 1)}>Next</button></div></div>
      </main>

      {/* MEDICINE DETAILS MODAL */}
      {showDetailsModal && selectedMedDetails && <div role="dialog" aria-modal="true" aria-label="Medicine details" onClick={(event) => { if (event.target === event.currentTarget) setShowDetailsModal(false); }} style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.85)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000, padding: 15 }}>
        <div className="bg-dark p-4 rounded border border-secondary" style={{ width: "min(500px, 100%)", maxHeight: "90vh", overflowY: "auto", color: "white" }}>
          <h4 className="text-info mb-3 text-center">Medicine Complete Details</h4>
          {getImageUrl(selectedMedDetails.image) && <div className="text-center mb-3"><img src={getImageUrl(selectedMedDetails.image)} alt={selectedMedDetails.name || "Medicine"} style={{ maxWidth: 110, maxHeight: 110, objectFit: "contain" }} /></div>}
          <div className="d-flex flex-column gap-2" style={{ fontSize: 14 }}>
            <div><strong>Medicine ID:</strong> {selectedMedDetails.id || "—"}</div><div><strong>Name:</strong> {selectedMedDetails.name || "—"}</div><div><strong>Manufacturer:</strong> {selectedMedDetails.manufacturer || "—"}</div><div><strong>Unit Price:</strong> ₹{selectedMedDetails.unitPrice ?? 0}</div><div><strong>Discount:</strong> {selectedMedDetails.discount ?? 0}%</div><div><strong>Quantity:</strong> {selectedMedDetails.quantity ?? 0}</div><div><strong>Expiry Date:</strong> {normalizeDate(selectedMedDetails.expiryDate) || "—"}</div><div><strong>Category (ItemMedicine):</strong> {selectedMedDetails.itemMedicine || "—"}</div><div><strong>Type:</strong> {selectedMedDetails.type || "—"}</div><div><strong>Medicines Type:</strong> {selectedMedDetails.medicinesType || "—"}</div><div><strong>Only Mg Medicine:</strong> {selectedMedDetails.onlyMgMedicine || "—"}</div><div><strong>Delivery Select Type:</strong> {getDeliverySelectTypeName(selectedMedDetails) || "—"}</div>
          </div>
          <div className="d-flex justify-content-end mt-4"><button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowDetailsModal(false)}>Close</button></div>
        </div>
      </div>}

      {/* UPDATE MEDICINE MODAL */}
      {showEditModal && <div role="dialog" aria-modal="true" aria-label="Update medicine" onClick={(event) => { if (event.target === event.currentTarget && !saving) setShowEditModal(false); }} style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.85)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000, padding: 15 }}>
        <div className="bg-dark p-4 rounded border border-secondary" style={{ width: "min(700px, 100%)", maxHeight: "90vh", overflowY: "auto", color: "white" }}>
          <h4 className="text-primary mb-4 text-center">Update Medicine Details</h4>
          <form onSubmit={handleUpdateSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3"><label className="small text-white-50">Medicine Name*</label><input type="text" className="form-control bg-dark text-white border-secondary" value={currentMed.name} onChange={(e) => setCurrentMed((p) => ({ ...p, name: e.target.value }))} required /></div>
              <div className="col-md-6 mb-3"><label className="small text-white-50">Manufacturer*</label><input type="text" className="form-control bg-dark text-white border-secondary" value={currentMed.manufacturer} onChange={(e) => setCurrentMed((p) => ({ ...p, manufacturer: e.target.value }))} required /></div>
              <div className="col-md-4 mb-3"><label className="small text-white-50">Unit Price*</label><input type="number" min="0" step="any" className="form-control bg-dark text-white border-secondary" value={currentMed.unitPrice} onChange={(e) => setCurrentMed((p) => ({ ...p, unitPrice: e.target.value }))} required /></div>
              <div className="col-md-4 mb-3"><label className="small text-white-50">Discount (%)</label><input type="number" min="0" max="100" step="any" className="form-control bg-dark text-white border-secondary" value={currentMed.discount} onChange={(e) => setCurrentMed((p) => ({ ...p, discount: e.target.value }))} /></div>
              <div className="col-md-4 mb-3"><label className="small text-white-50">Quantity*</label><input type="number" min="0" step="1" className="form-control bg-dark text-white border-secondary" value={currentMed.quantity} onChange={(e) => setCurrentMed((p) => ({ ...p, quantity: e.target.value }))} required /></div>
              <div className="col-md-4 mb-3"><label className="small text-white-50">Type*</label><select className="form-select bg-dark text-white border-secondary" value={currentMed.type} onChange={(e) => setCurrentMed((p) => ({ ...p, type: e.target.value }))} required><option value="">Select</option>{["Medicines", "Personal Care", "Health Conditions", "Vitamins & Supplements", "Diabetes Care", "HealthCare Devices", "Homeopathic Medicine", "Health Guide"].map((type) => <option key={type} value={type}>{type}</option>)}</select></div>
              <div className="col-md-4 mb-3"><label className="small text-white-50">Medicine Type*</label><input type="text" className="form-control bg-dark text-white border-secondary" value={currentMed.medicinesType} onChange={(e) => setCurrentMed((p) => ({ ...p, medicinesType: e.target.value }))} required /></div>
              <div className="col-md-4 mb-3"><label className="small text-white-50">Category*</label><input type="text" className="form-control bg-dark text-white border-secondary" value={currentMed.itemMedicine} onChange={(e) => setCurrentMed((p) => ({ ...p, itemMedicine: e.target.value }))} required /></div>
              <div className="col-md-4 mb-3"><label className="small text-white-50">Delivery Select Type</label><select className="form-select bg-dark text-white border-secondary" value={currentMed.deliverySelectTypeId ?? ""} onChange={(e) => { const selectedId = e.target.value; const selectedItem = deliverySelectTypes.find((item) => String(read(item, "deliveryselecttypeid", "Deliveryselecttypeid", "deliverySelectTypeId", "DeliverySelectTypeId")) === String(selectedId)); setCurrentMed((p) => ({ ...p, deliverySelectTypeId: selectedId, deliverySelectType: selectedItem ? read(selectedItem, "deliveryselecttype", "Deliveryselecttype", "deliverySelectType", "DeliverySelectType") : "" })); }}><option value="">Select Delivery Type</option>{currentMed.deliverySelectTypeId !== "" && !deliverySelectTypes.some((item) => String(read(item, "deliveryselecttypeid", "Deliveryselecttypeid", "deliverySelectTypeId", "DeliverySelectTypeId")) === String(currentMed.deliverySelectTypeId)) && <option value={currentMed.deliverySelectTypeId}>{currentMed.deliverySelectType || `Delivery Type ${currentMed.deliverySelectTypeId}`}</option>}{deliverySelectTypes.map((item) => { const optionId = read(item, "deliveryselecttypeid", "Deliveryselecttypeid", "deliverySelectTypeId", "DeliverySelectTypeId"); const optionName = read(item, "deliveryselecttype", "Deliveryselecttype", "deliverySelectType", "DeliverySelectType"); return <option key={String(optionId)} value={optionId}>{optionName}</option>; })}</select></div>
              <div className="col-md-4 mb-3"><label className="small text-white-50">Only Mg Medicine</label><input type="text" className="form-control bg-dark text-white border-secondary" value={currentMed.onlyMgMedicine} onChange={(e) => setCurrentMed((p) => ({ ...p, onlyMgMedicine: e.target.value }))} /></div>
              <div className="col-md-4 mb-3"><label className="small text-white-50">Expiry Date*</label><input type="date" className="form-control bg-dark text-white border-secondary" value={toInputDate(currentMed.expiryDate)} onChange={(e) => setCurrentMed((p) => ({ ...p, expiryDate: e.target.value }))} required /></div>
              <div className="col-md-4 mb-3"><label className="small text-white-50">Upload Image</label><input type="file" accept="image/*" className="form-control bg-dark text-white border-secondary" onChange={handleEditImageChange} /><small className="text-white-50">Leave empty to keep the existing image.</small></div>
            </div>
            <div className="d-flex justify-content-end gap-2 mt-3"><button type="button" className="btn btn-secondary btn-sm" disabled={saving} onClick={() => setShowEditModal(false)}>Cancel</button><button type="submit" className="btn btn-primary btn-sm" disabled={saving}>{saving ? <><span className="spinner-border spinner-border-sm me-2" />Saving...</> : "Save Changes"}</button></div>
          </form>
        </div>
      </div>}
    </div>
  );
}
