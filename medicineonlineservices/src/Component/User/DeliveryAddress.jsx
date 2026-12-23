
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Link, useNavigate } from "react-router-dom";
// import { useCart } from "../User/CartContext";
// import { 
//   X, Trash2, Edit, Plus, MapPin, LogOut, 
//   Home, Briefcase, HelpCircle, Phone, Navigation, 
//   User as UserIcon, LayoutDashboard, ShoppingBag, ChevronRight, Mail, Globe, Map
// } from "lucide-react";

// const API = "https://ecommerencesite.onrender.com/api/Patient_CustomerAPI";

// export default function DeliveryAddress() {
//   const navigate = useNavigate();
//   const { setSelectedAddress, cartItems } = useCart();

//   // --- States ---
//   const [addresses, setAddresses] = useState([]);
//   const [selectedIndex, setSelectedIndex] = useState(null);
//   const [loading, setLoading] = useState(true);
  
//   const [openDashboard, setOpenDashboard] = useState(true);
//   const [openMasterUpdate, setOpenMasterUpdate] = useState(true);
//   const [showAddPopup, setShowAddPopup] = useState(false);
//   const [showEditPopup, setShowEditPopup] = useState(false);
//   const [editData, setEditData] = useState(null);
//   const [activeModal, setActiveModal] = useState(null);
//   const [modalData, setModalData] = useState([]);

//   const [user] = useState(() => {
//     const savedUser = localStorage.getItem("user");
//     return savedUser ? JSON.parse(savedUser) : null;
//   });

//   const initialForm = {
//     fullName: "", 
//     gender: "selectgender",
//     email: user?.email || "", 
//     phoneNumber: "", 
//     address: "", 
//     customerCity: "", 
//     customerState: "", 
//     customerZipCode: "", 
//     age: "", 
//     addressType: "Home"  
//   };

//   const [formData, setFormData] = useState(initialForm);

//   // --- Address Type Selection Handler ---
//   const handleTypeChange = (type) => {
//     if (showEditPopup) {
//       setEditData((prev) => ({ ...prev, addressType: type, AddressType: type }));
//     } else {
//       setFormData((prev) => ({ ...prev, addressType: type, AddressType: type }));
//     }
//   };

//   const currentType = showEditPopup ? (editData?.addressType || editData?.AddressType || "Home") : (formData.addressType || "Home");

//   const fetchModalData = async (type, endpoint) => {
//     setActiveModal(type);
//     try {
//       const res = await axios.get(`https://ecommerencesite.onrender.com/api/Patient_CustomerAPI/${endpoint}`);
//       setModalData(res.data?.data || res.data || []);
//     } catch (err) {
//       console.error("Modal Fetch Error:", err);
//       setModalData([]);
//     }
//   };

//   // --- Automatic Pincode Fetching with Strict Bihar Check ---
//   useEffect(() => {
//     const zip = showEditPopup ? editData?.customerZipCode : formData.customerZipCode;
//     if (zip?.length === 6) {
//       const fetchPincodeDetails = async () => {
//         try {
//           const response = await axios.get(`https://api.postalpincode.in/pincode/${zip}`);
//           if (response.data[0].Status === "Success") {
//             const postOffice = response.data[0].PostOffice[0];
//             const fetchedState = postOffice.State;
//             const fetchedCity = postOffice.District;

//             // Agar State Bihar nahi hai to warning alert
//             if (fetchedState.trim().toLowerCase() !== "bihar") {
//               alert("⚠️ COMING SOON MEDICINE AVAILABLE");
//             }

//             const update = { 
//               customerCity: fetchedCity, 
//               customerState: fetchedState 
//             };

//             if (showEditPopup) setEditData(prev => ({ ...prev, ...update }));
//             else setFormData(prev => ({ ...prev, ...update }));
//           } else {
//             alert("❌ Invalid Pincode!");
//           }
//         } catch (error) { 
//           console.error("Pincode API Error", error); 
//         }
//       };
//       fetchPincodeDetails();
//     }
//   }, [formData.customerZipCode, editData?.customerZipCode, showEditPopup]);

//   const fetchAddresses = async () => {
//     if (!user?.email) { 
//       setLoading(false); 
//       return; 
//     }
//     try {
//       const res = await axios.get(`${API}/GetAllPatients_Customers`);
//       const raw = res.data?.data || res.data || [];
      
//       const filtered = raw.filter(
//         item => item.email?.trim().toLowerCase() === user?.email?.trim().toLowerCase()
//       );
      
//       setAddresses(filtered.sort((a, b) => a.patient_CustomerId - b.patient_CustomerId));
//     } catch (err) { 
//       console.error("Fetch Error:", err); 
//     } finally { 
//       setLoading(false); 
//     }
//   };

//   useEffect(() => { fetchAddresses(); }, [user]);

//   // --- Final Save Validation ---
//   const handleFinalSave = async (isUpdate) => {
//     const data = isUpdate ? editData : formData;
    
//     // Strict State Validation Check
//     if (!data.customerState || data.customerState.trim().toLowerCase() !== "bihar") {
//       alert("❌ COMING SOON MEDICINE AVAILABLE");
//       return;
//     }

//     const payload = {
//       ...data,
//       addressType: data.addressType || data.AddressType || "Home",
//       AddressType: data.addressType || data.AddressType || "Home",
//       patient_CustomerId: isUpdate ? data.patient_CustomerId : 0
//     };

//     try {
//       if (isUpdate) {
//         await axios.put(`${API}/UpdatePatient_Customer`, payload);
//       } else {
//         await axios.post(`${API}/AddPatient_Customer`, payload);
//       }
//       setShowEditPopup(false); 
//       setShowAddPopup(false);
//       setFormData(initialForm);
//       fetchAddresses();
//       alert("✅ Address Saved Successfully!");
//     } catch (err) { alert("Action Failed. Please check connection."); }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Delete this address?")) {
//       try {
//         await axios.delete(`https://ecommerencesite.onrender.com/api/Patient_CustomerAPI/DeletePatient/${id}`);
//         fetchAddresses();
//         alert("✅ Address Deleted Successfully!");
//       } catch (err) { 
//         console.error("Delete Error:", err.response || err.message);
//         alert("Failed to delete. Please check network/API route setup.");
//       }
//     }
//   };

//   if (loading) return <div className="vh-100 bg-dark d-flex justify-content-center align-items-center text-success fw-bold">Loading...</div>;

//   return (
//     <div className="dashboard-container" style={{ display: "flex", minHeight: "100vh", background: "#f4f7f6", fontFamily: "'Inter', sans-serif" }}>
//       <style>{`
//         .modern-sidebar { width: 270px; height: 100vh; background-color: #ffffff; border-right: 1px solid #e2e8f0; display: flex; flex-direction: column; justify-content: space-between; padding: 24px 18px; position: fixed; left: 0; top: 0; z-index: 1000; box-sizing: border-box; overflow-y: auto; }
//         .modern-brand { display: flex; align-items: center; gap: 12px; padding-bottom: 18px; border-bottom: 1px solid #f1f5f9; margin-bottom: 18px; text-decoration: none; }
//         .modern-brand span { font-weight: 700; color: #0fa462; font-size: 1.25rem; }
//         .modern-nav-menu { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }
//         .modern-nav-item { display: flex; align-items: center; justify-content: space-between; padding: 11px 14px; color: #475569; text-decoration: none; border-radius: 10px; font-weight: 600; font-size: 0.9rem; background: none; border: none; width: 100%; text-align: left; cursor: pointer; transition: all 0.2s ease; }
//         .modern-nav-item:hover { background-color: #f0fdf4; color: #0fa462; }
//         .modern-nav-item.active { background-color: #0fa462; color: #ffffff; box-shadow: 0 4px 12px rgba(15, 164, 98, 0.2); }
//         .modern-link-content { display: flex; align-items: center; gap: 12px; }
//         .modern-submenu { list-style: none; padding: 6px 0 6px 32px; display: flex; flex-direction: column; gap: 4px; }
//         .modern-submenu button { color: #64748b; text-decoration: none; font-size: 0.85rem; padding: 7px 12px; border-radius: 8px; display: block; font-weight: 500; background: none; border: none; text-align: left; width: 100%; cursor: pointer; transition: all 0.15s ease; }
//         .modern-submenu button:hover { background-color: #f0fdf4; color: #0fa462; padding-left: 16px; }
//         .sidebar-footer { margin-top: auto; border-top: 1px solid #f1f5f9; padding-top: 16px; display: flex; flex-direction: column; gap: 12px; }
//         .user-profile-card { display: flex; align-items: center; gap: 12px; padding: 10px; background-color: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0; }
//         .user-avatar { width: 38px; height: 38px; background-color: #dcfce7; color: #0fa462; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 1rem; }
//         .user-info { display: flex; flex-direction: column; overflow: hidden; }
//         .user-name { font-weight: 600; font-size: 0.85rem; color: #1e293b; white-space: nowrap; text-overflow: ellipsis; overflow: hidden; }
//         .user-role { font-size: 0.7rem; color: #64748b; font-weight: 500; }
//         .modern-logout-btn { display: flex; align-items: center; gap: 10px; padding: 8px 12px; color: #ef4444; text-decoration: none; font-weight: 600; font-size: 0.88rem; border-radius: 8px; transition: background 0.2s; }
//         .modern-logout-btn:hover { background-color: #fef2f2; }
//         .main-workspace { margin-left: 270px; width: calc(100% - 270px); padding: 32px; box-sizing: border-box; }
        
//         /* Fixed Form Input & Autofill Text Color Fixes */
//         .modal-body-custom input, 
//         .modal-body-custom select, 
//         .modal-body-custom textarea { 
//           color: #ffffff !important; 
//           background-color: #1e293b !important; 
//           border: 1px solid #475569 !important;
//         }
//         .modal-body-custom input:-webkit-autofill,
//         .modal-body-custom input:-webkit-autofill:hover, 
//         .modal-body-custom input:-webkit-autofill:focus, 
//         .modal-body-custom input:-webkit-autofill:active {
//           -webkit-box-shadow: 0 0 0 30px #1e293b inset !important;
//           -webkit-text-fill-color: #ffffff !important;
//         }
//         .modal-body-custom input:focus, 
//         .modal-body-custom select:focus, 
//         .modal-body-custom textarea:focus {
//           border-color: #0fa462 !important;
//           box-shadow: 0 0 0 2px rgba(15, 164, 98, 0.25) !important;
//         }
//         .modal-body-custom input::placeholder, 
//         .modal-body-custom textarea::placeholder { 
//           color: #94a3b8 !important; 
//           opacity: 1 !important; 
//         }
//         .modal-body-custom option {
//           background-color: #1e293b !important;
//           color: #ffffff !important;
//         }
//       `}</style>

//       {/* SIDEBAR (UNTOUCHED) */}
//       <div className="modern-sidebar">
//         <div>
//           <Link to="/dashboards" className="modern-brand">
//             <img src="/AKMedizostore.png" alt="logo" width="36" height="36" style={{ objectFit: 'contain' }} />
//             <span>AK Medistore</span>
//           </Link>

//           <ul className="modern-nav-menu">
//             <li>
//               <button className={`modern-nav-item ${openDashboard ? "active" : ""}`} onClick={() => setOpenDashboard(!openDashboard)}>
//                 <div className="modern-link-content">
//                   <i className="fa-solid fa-chart-pie"></i>
//                   <span>Dashboard</span>
//                 </div>
//                 <i className={`fa-solid ${openDashboard ? "fa-chevron-down" : "fa-chevron-right"}`} style={{ fontSize: "0.75rem" }}></i>
//               </button>

//               {openDashboard && (
//                 <ul className="modern-submenu">
//                   <li><button onClick={() => fetchModalData("med", "AllMedicationtracker")}>Medication Tracker</button></li>
//                   <li><button onClick={() => fetchModalData("test", "AllTestReports")}>Test Reports</button></li>
//                   <li><button onClick={() => fetchModalData("health", "AllHealthHistory")}>Health History</button></li>
//                   <li><button onClick={() => fetchModalData("monthly", "AllMonthlyProgress")}>Monthly Progress</button></li>
//                   <li><button onClick={() => fetchModalData("prescriptions", "AllPrescriptions")}>Prescriptions</button></li>
//                   <li><button onClick={() => fetchModalData("history", "AllHistory")}>History</button></li>
//                   <li><button onClick={() => fetchModalData("support", "AllticketHelpSupport")}>Help & Support</button></li>
//                   <li><button onClick={() => setActiveModal("settings")}>Settings</button></li>
//                   <li><button onClick={() => fetchModalData("lab", "AllOffersAsync")} style={{ color: "#0fa462", fontWeight: "700" }}>🧪 LAB TEST PANEL</button></li>
//                 </ul>
//               )}
//             </li>

//             <li>
//               <button className="modern-nav-item" onClick={() => setOpenMasterUpdate(!openMasterUpdate)}>
//                 <div className="modern-link-content">
//                   <i className="fa-solid fa-pen-to-square"></i>
//                   <span>Master Update</span>
//                 </div>
//                 <i className={`fa-solid ${openMasterUpdate ? "fa-chevron-down" : "fa-chevron-right"}`} style={{ fontSize: "0.75rem" }}></i>
//               </button>
//               {openMasterUpdate && (
//                 <ul className="modern-submenu">
//                   <li><button onClick={() => window.location.href="/deliveryaddress"}>Delivery Address</button></li>
//                   <li><button onClick={() => window.location.href="/addbankrefundableamounts"}>Refund Bank Details</button></li>
//                   <li><Link to="/bankdetailsrefundlist" style={{ textDecoration: 'none', color: '#0fa462', fontWeight: '600', fontSize: '0.9rem' }}><i className="fas fa-undo me-2"></i>Bankdetailsrefundlist</Link></li>
//                 </ul>
//               )}
//             </li>

//             <li><Link to="/medicinedisplay" className="modern-nav-item"><div className="modern-link-content"><i className="fa-solid fa-pills"></i><span>Medicines</span></div></Link></li>
//             <li>
//               <Link to="/carts" className="modern-nav-item">
//                 <div className="modern-link-content"><i className="fa-solid fa-shopping-cart"></i><span>My Cart</span></div>
//                 {cartItems.length > 0 && <span style={{ background: "#ef4444", color: "#fff", padding: "2px 8px", borderRadius: "12px", fontSize: "11px", fontWeight: "700" }}>{cartItems.length}</span>}
//               </Link>
//             </li>
//             <li><Link to="/order" className="modern-nav-item"><div className="modern-link-content"><i className="fa-solid fa-truck"></i><span>Orders</span></div></Link></li>
//             <li>
//               <Link to="/customeraddmedicines" className="modern-nav-item">
//                 <div className="modern-link-content">
//                   <i className="fa-solid fa-circle-exclamation"></i>
//                   <span>Unavailable Medicines</span>
//                 </div>
//               </Link>
//             </li>
//             <li>
//               <Link to="/profile" className="modern-nav-item">
//                 <div className="modern-link-content">
//                   <i className="fa-solid fa-user"></i>
//                   <span>Customer Profile</span>
//                 </div>
//               </Link>
//             </li>
//           </ul>
//         </div>

//         <div className="sidebar-footer">
//           <div className="user-profile-card">
//             <div className="user-avatar">
//               {user ? (user.firstName ? user.firstName.charAt(0).toUpperCase() : "U") : "U"}
//             </div>
//             <div className="user-info">
//               <span className="user-name">
//                 {user ? `${user.firstName} ${user.lastName || ""}` : "Guest User"}
//               </span>
//               <span className="user-role">Customer Account</span>
//             </div>
//           </div>
//           <Link to="/header" className="modern-logout-btn"><i className="fa-solid fa-right-from-bracket"></i><span>Log Out</span></Link>
//         </div>
//       </div>

//       {/* MAIN WORKSPACE */}
//       <div className="flex-grow-1 p-4 overflow-auto main-workspace">
//         <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom border-secondary">
//           <h4 className="fw-bold m-0 d-flex align-items-center gap-2 text-dark"><MapPin className="text-success" /> My Delivery Addresses</h4>
//           <button className="btn btn-success px-4 rounded-pill fw-bold" onClick={() => { setFormData(initialForm); setShowAddPopup(true); }}><Plus size={18}/> ADD NEW</button>
//         </div>

//         <div className="row">
//           {addresses.length === 0 ? (
//             <div className="text-center text-muted py-5">No delivery addresses found. Click "ADD NEW" to create one.</div>
//           ) : (
//             addresses.map((addr, idx) => (
//               <div key={addr.patient_CustomerId} className="col-12 mb-3">
//                 <div className={`p-4 border rounded-4 cursor-pointer transition-all ${selectedIndex === idx ? "border-success bg-success bg-opacity-10 shadow-lg" : "border-secondary bg-black"}`} onClick={() => setSelectedIndex(idx)}>
//                   <div className="d-flex justify-content-between">
//                     <div className="w-100">
//                       <div className="d-flex align-items-center gap-2 mb-2">
//                         {/* Selected Address Type Show Here */}
//                         <span className="badge bg-secondary text-uppercase" style={{fontSize: '10px'}}>{addr.addressType || addr.AddressType || 'Home'}</span>
//                         <span className="badge bg-dark border border-success text-success" style={{fontSize: '10px'}}>{addr.gender}</span>
//                       </div>
//                       <h6 className="fw-bold text-white mb-1">{addr.fullName}</h6>
//                       <div className="small text-white-50 mb-1"><Mail size={14} className="me-2"/>{addr.email}</div>
//                       <div className="small text-info mb-1"><Phone size={14} className="me-2"/>{addr.phoneNumber}</div>
//                       <div className="small text-white-50 mb-3"><Navigation size={14} className="me-2"/>{addr.address}</div>
                      
//                       <div className="pt-2 border-top border-secondary row g-0 text-center">
//                           <div className="col-4 border-end border-secondary"><small className="d-block text-muted">CITY</small><span className="text-success small">{addr.customerCity || "N/A"}</span></div>
//                           <div className="col-4 border-end border-secondary"><small className="d-block text-muted">STATE</small><span className="text-white small">{addr.customerState || "N/A"}</span></div>
//                           <div className="col-4"><small className="d-block text-muted">PIN</small><span className="text-warning small">{addr.customerZipCode || "N/A"}</span></div>
//                       </div>
//                     </div>
//                     <div className="d-flex flex-column gap-2 ms-3">
//                       <button className="btn btn-sm btn-outline-info border-0" onClick={(e) => { e.stopPropagation(); setEditData(addr); setShowEditPopup(true); }}><Edit size={18}/></button>
//                       <button className="btn btn-sm btn-outline-danger border-0" onClick={(e) => { e.stopPropagation(); handleDelete(addr.patient_CustomerId); }}><Trash2 size={18}/></button>
//                     </div>
//                   </div>
//                   {selectedIndex === idx && (
//                     <button className="btn btn-warning w-100 mt-3 fw-bold py-2 shadow" onClick={() => { setSelectedAddress(addr); navigate("/carts"); }}>DELIVER HERE <ChevronRight size={16}/></button>
//                   )}
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       </div>

//       {/* --- ADD/EDIT MODAL --- */}
//       {(showEditPopup || showAddPopup) && (
//         <div className="modal-overlay d-flex justify-content-center align-items-center p-3" style={{position:'fixed', inset:0, background: 'rgba(0,0,0,0.85)', zIndex: 1200}}>
//           <div className="bg-dark p-4 rounded-4 border border-secondary shadow-lg overflow-auto modal-body-custom" style={{width: '100%', maxWidth: '500px', maxHeight: '90vh'}}>
//             <div className="d-flex justify-content-between align-items-center mb-3">
//               <h5 className="text-success fw-bold m-0">{showEditPopup ? "✏️ Edit Address" : "🏠 Add New Address"}</h5>
//               <button className="btn btn-sm text-white" onClick={() => { setShowEditPopup(false); setShowAddPopup(false); }}><X size={20}/></button>
//             </div>
            
//             <div className="row g-3">
//               <div className="col-12 mb-2">
//                 <label className="small text-light mb-2 d-block fw-semibold">Save Address As:</label>
//                 <div className="d-flex gap-2">
//                   {['Home', 'Office', 'Other'].map(type => (
//                     <button 
//                       key={type} 
//                       type="button" 
//                       className={`btn btn-sm flex-fill fw-bold ${currentType === type ? 'btn-success' : 'btn-outline-secondary text-white'}`}
//                       onClick={() => handleTypeChange(type)}
//                     >
//                       {type}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               <div className="col-12">
//                 <label className="small text-light mb-1">Full Name</label>
//                 <input 
//                   type="text" 
//                   className="form-control" 
//                   value={showEditPopup ? (editData?.fullName || "") : formData.fullName} 
//                   onChange={(e) => showEditPopup ? setEditData({...editData, fullName: e.target.value}) : setFormData({...formData, fullName: e.target.value})} 
//                   placeholder="Enter full name"
//                 />
//               </div>

//               <div className="col-md-6">
//                 <label className="small text-light mb-1">Gender</label>
//                 <select 
//                   className="form-control" 
//                   value={showEditPopup ? (editData?.gender || "selectgender") : formData.gender}
//                   onChange={(e) => showEditPopup ? setEditData({...editData, gender: e.target.value}) : setFormData({...formData, gender: e.target.value})}
//                 >
//                   <option value="selectgender" disabled>Select Gender</option>
//                   <option value="Male">Male</option>
//                   <option value="Female">Female</option>
//                   <option value="Other">Other</option>
//                 </select>
//               </div>

//               <div className="col-md-6">
//                 <label className="small text-light mb-1">Age</label>
//                 <input 
//                   type="number" 
//                   className="form-control" 
//                   value={showEditPopup ? (editData?.age || 0) : formData.age} 
//                   onChange={(e) => showEditPopup ? setEditData({...editData, age: Number(e.target.value)}) : setFormData({...formData, age: Number(e.target.value)})} 
//                   placeholder="Age"
//                 />
//               </div>

//               <div className="col-md-6">
//                 <label className="small text-light mb-1">Email</label>
//                 <input 
//                   type="email" 
//                   className="form-control" 
//                   value={showEditPopup ? (editData?.email || "") : formData.email} 
//                   onChange={(e) => showEditPopup ? setEditData({...editData, email: e.target.value}) : setFormData({...formData, email: e.target.value})} 
//                   placeholder="Email"
//                 />
//               </div>

//               <div className="col-md-6">
//                 <label className="small text-light mb-1">Phone Number</label>
//                 <input 
//                   type="text" 
//                   className="form-control" 
//                   MaxLength="10"  
//                   value={showEditPopup ? (editData?.phoneNumber || "") : formData.phoneNumber} 
//                   onChange={(e) => showEditPopup ? setEditData({...editData, phoneNumber: e.target.value}) : setFormData({...formData, phoneNumber: e.target.value})} 
//                   placeholder="Phone Number"
//                 />
//               </div>

//               <div className="col-12">
//                 <label className="small text-light mb-1">Street Address</label>
//                 <textarea 
//                   className="form-control" 
//                   rows="2"
//                   value={showEditPopup ? (editData?.address || "") : formData.address} 
//                   onChange={(e) => showEditPopup ? setEditData({...editData, address: e.target.value}) : setFormData({...formData, address: e.target.value})} 
//                   placeholder="House no, street, landmark"
//                 ></textarea>
//               </div>

//               <div className="col-md-4">
//                 <label className="small text-light mb-1">Pincode</label>
//                 <input 
//                   type="text" 
//                   maxLength="6" 
//                   className="form-control" 
//                   value={showEditPopup ? (editData?.customerZipCode || "") : formData.customerZipCode} 
//                   onChange={(e) => showEditPopup ? setEditData({...editData, customerZipCode: e.target.value}) : setFormData({...formData, customerZipCode: e.target.value})} 
//                   placeholder="6 digits"
//                 />
//               </div>

//               <div className="col-md-4">
//                 <label className="small text-light mb-1">City</label>
//                 <input 
//                   type="text" 
//                   className="form-control" 
//                   readOnly 
//                   value={showEditPopup ? (editData?.customerCity || "") : formData.customerCity} 
//                   placeholder="Auto-fetched"
//                 />
//               </div>

//               <div className="col-md-4">
//                 <label className="small text-light mb-1">State</label>
//                 <input 
//                   type="text" 
//                   className="form-control" 
//                   readOnly 
//                   value={showEditPopup ? (editData?.customerState || "") : formData.customerState} 
//                   placeholder="Auto-fetched"
//                 />
//               </div>

//               <div className="col-12 mt-4 d-flex gap-2">
//                 <button className="btn btn-secondary flex-fill" onClick={() => { setShowEditPopup(false); setShowAddPopup(false); }}>Cancel</button>
//                 <button className="btn btn-success flex-fill fw-bold" onClick={() => handleFinalSave(showEditPopup)}>Save Address</button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

//2.

// import React, { useCallback, useEffect, useMemo, useState } from "react";
// import axios from "axios";
// import { Link, useNavigate } from "react-router-dom";
// import { useCart } from "../User/CartContext";
// import {
//   X, Trash2, Edit, Plus, MapPin, Navigation, Phone, Mail,
//   ChevronRight, Home, Briefcase, User as UserIcon
// } from "lucide-react";

// const API = "https://ecommerencesite.onrender.com/api/Patient_CustomerAPI";
// const PINCODE_API = "https://api.postalpincode.in/pincode";

// const emptyAddress = (email = "") => ({
//   fullName: "",
//   gender: "selectgender",
//   email,
//   phoneNumber: "",
//   address: "",
//   customerCity: "",
//   customerState: "",
//   customerZipCode: "",
//   age: "",
//   addressType: "Home",
//   AddressType: "Home"
// });

// const getAddressType = (address) =>
//   address?.addressType || address?.AddressType || "Home";

// const normalizeEmail = (value) => String(value || "").trim().toLowerCase();

// export default function DeliveryAddress() {
//   const navigate = useNavigate();
//   const { setSelectedAddress, cartItems = [] } = useCart();

//   const [addresses, setAddresses] = useState([]);
//   const [selectedIndex, setSelectedIndex] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [pincodeLoading, setPincodeLoading] = useState(false);
//   const [pincodeMessage, setPincodeMessage] = useState("");

//   const [openDashboard, setOpenDashboard] = useState(true);
//   const [openMasterUpdate, setOpenMasterUpdate] = useState(true);
//   const [showAddPopup, setShowAddPopup] = useState(false);
//   const [showEditPopup, setShowEditPopup] = useState(false);
//   const [editData, setEditData] = useState(null);

//   const [activeModal, setActiveModal] = useState(null);
//   const [modalData, setModalData] = useState([]);

//   const [user] = useState(() => {
//     try {
//       const savedUser = localStorage.getItem("user");
//       return savedUser ? JSON.parse(savedUser) : null;
//     } catch {
//       return null;
//     }
//   });

//   const initialForm = useMemo(
//     () => emptyAddress(user?.email || ""),
//     [user?.email]
//   );
//   const [formData, setFormData] = useState(initialForm);

//   const isEditing = showEditPopup;
//   const activeAddress = isEditing ? editData : formData;
//   const currentType = getAddressType(activeAddress);

//   const updateActiveAddress = (field, value) => {
//     if (isEditing) {
//       setEditData((previous) => ({ ...previous, [field]: value }));
//     } else {
//       setFormData((previous) => ({ ...previous, [field]: value }));
//     }
//   };

//   const handleTypeChange = (type) => {
//     updateActiveAddress("addressType", type);
//     updateActiveAddress("AddressType", type);
//   };

//   const closeAddressModal = () => {
//     setShowAddPopup(false);
//     setShowEditPopup(false);
//     setEditData(null);
//     setPincodeMessage("");
//   };

//   const openAddModal = () => {
//     setFormData(emptyAddress(user?.email || ""));
//     setEditData(null);
//     setShowEditPopup(false);
//     setShowAddPopup(true);
//     setPincodeMessage("");
//   };

//   const openEditModal = (address) => {
//     const normalized = {
//       ...emptyAddress(user?.email || ""),
//       ...address,
//       addressType: getAddressType(address),
//       AddressType: getAddressType(address),
//       customerZipCode: String(address?.customerZipCode || "")
//     };
//     setEditData(normalized);
//     setShowAddPopup(false);
//     setShowEditPopup(true);
//     setPincodeMessage("");
//   };

//   const fetchModalData = async (type, endpoint) => {
//     setActiveModal(type);
//     try {
//       const response = await axios.get(`${API}/${endpoint}`);
//       const data = response.data?.data ?? response.data;
//       setModalData(Array.isArray(data) ? data : []);
//     } catch (error) {
//       console.error("Dashboard modal fetch error:", error);
//       setModalData([]);
//       alert("Unable to load this section. Please try again.");
//     }
//   };

//   // Auto-fill city/state by PIN. This does not prevent saving an address
//   // outside Bihar; medicine availability should be checked on the medicine
//   // listing/cart using the selected delivery PIN.
//   useEffect(() => {
//     const zip = String(activeAddress?.customerZipCode || "").replace(/\D/g, "");
//     if (zip.length !== 6) {
//       setPincodeMessage("");
//       return;
//     }

//     let cancelled = false;
//     const timer = setTimeout(async () => {
//       setPincodeLoading(true);
//       setPincodeMessage("");
//       try {
//         const response = await axios.get(`${PINCODE_API}/${zip}`);
//         const result = response.data?.[0];

//         if (cancelled) return;

//         if (result?.Status === "Success" && result?.PostOffice?.length) {
//           const office = result.PostOffice[0];
//           const cityState = {
//             customerCity: office.District || office.Block || office.Name || "",
//             customerState: office.State || ""
//           };

//           if (isEditing) {
//             setEditData((previous) => ({ ...previous, ...cityState }));
//           } else {
//             setFormData((previous) => ({ ...previous, ...cityState }));
//           }

//           setPincodeMessage(
//             cityState.customerState.trim().toLowerCase() === "bihar"
//               ? "PIN verified. Bihar delivery area."
//               : "PIN verified. Medicine availability may be limited outside Bihar."
//           );
//         } else {
//           setPincodeMessage("Invalid PIN code. Please check the 6-digit PIN.");
//         }
//       } catch (error) {
//         if (!cancelled) {
//           console.error("PIN lookup error:", error);
//           setPincodeMessage("Could not verify PIN right now. Please try again.");
//         }
//       } finally {
//         if (!cancelled) setPincodeLoading(false);
//       }
//     }, 450);

//     return () => {
//       cancelled = true;
//       clearTimeout(timer);
//     };
//   }, [activeAddress?.customerZipCode, isEditing]);

//   const fetchAddresses = useCallback(async () => {
//     if (!user?.email) {
//       setAddresses([]);
//       setLoading(false);
//       return;
//     }

//     try {
//       const response = await axios.get(`${API}/GetAllPatients_Customers`);
//       const raw = response.data?.data ?? response.data;
//       const list = Array.isArray(raw) ? raw : [];

//       const filtered = list.filter(
//         (item) => normalizeEmail(item.email) === normalizeEmail(user.email)
//       );

//       filtered.sort(
//         (a, b) =>
//           Number(a.patient_CustomerId || 0) - Number(b.patient_CustomerId || 0)
//       );
//       setAddresses(filtered);
//     } catch (error) {
//       console.error("Address fetch error:", error);
//       setAddresses([]);
//     } finally {
//       setLoading(false);
//     }
//   }, [user?.email]);

//   useEffect(() => {
//     fetchAddresses();
//   }, [fetchAddresses]);

//   const handleFinalSave = async (isUpdate) => {
//     const data = isUpdate ? editData : formData;
//     if (!data) return;

//     const requiredFields = [
//       ["fullName", "Please enter full name."],
//       ["phoneNumber", "Please enter phone number."],
//       ["address", "Please enter street address."],
//       ["customerZipCode", "Please enter PIN code."]
//     ];

//     for (const [field, message] of requiredFields) {
//       if (!String(data[field] || "").trim()) {
//         alert(message);
//         return;
//       }
//     }

//     const phone = String(data.phoneNumber).replace(/\D/g, "");
//     const pin = String(data.customerZipCode).replace(/\D/g, "");

//     if (phone.length !== 10) {
//       alert("Please enter a valid 10-digit phone number.");
//       return;
//     }
//     if (pin.length !== 6) {
//       alert("Please enter a valid 6-digit PIN code.");
//       return;
//     }

//     const addressType = getAddressType(data);
//     const payload = {
//       ...data,
//       phoneNumber: phone,
//       customerZipCode: pin,
//       addressType,
//       AddressType: addressType,
//       patient_CustomerId: isUpdate ? data.patient_CustomerId : 0
//     };

//     setSaving(true);
//     try {
//       if (isUpdate) {
//         await axios.put(`${API}/UpdatePatient_Customer`, payload);
//       } else {
//         await axios.post(`${API}/AddPatient_Customer`, payload);
//       }

//       closeAddressModal();
//       setFormData(emptyAddress(user?.email || ""));
//       await fetchAddresses();
//       alert("Address saved successfully.");
//     } catch (error) {
//       console.error("Save address error:", error.response || error);
//       alert(
//         error.response?.data?.message ||
//           "Address could not be saved. Please check the API and try again."
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this address?")) return;

//     try {
//       await axios.delete(`${API}/DeletePatient/${id}`);
//       if (selectedIndex !== null) setSelectedIndex(null);
//       await fetchAddresses();
//       alert("Address deleted successfully.");
//     } catch (error) {
//       console.error("Delete address error:", error.response || error);
//       alert("Failed to delete address. Please check the API route.");
//     }
//   };

//   const handleDeliverHere = (address, index) => {
//     setSelectedIndex(index);
//     setSelectedAddress(address);
//     navigate("/carts");
//   };

//   const closeDashboardModal = () => {
//     setActiveModal(null);
//     setModalData([]);
//   };

//   if (loading) {
//     return (
//       <div className="vh-100 d-flex justify-content-center align-items-center text-success fw-bold">
//         Loading delivery addresses...
//       </div>
//     );
//   }

//   return (
//     <div className="dashboard-container delivery-address-page">
//       <style>{`
//         * { box-sizing: border-box; }
//         .delivery-address-page {
//           display: flex; min-height: 100vh; background: #f4f7f6;
//           font-family: Inter, Arial, sans-serif; color: #1e293b;
//         }
//         .modern-sidebar {
//           width: 270px; height: 100vh; background: #fff;
//           border-right: 1px solid #e2e8f0; display: flex; flex-direction: column;
//           justify-content: space-between; padding: 24px 18px; position: fixed;
//           left: 0; top: 0; z-index: 1000; overflow-y: auto;
//         }
//         .modern-brand {
//           display: flex; align-items: center; gap: 12px; padding-bottom: 18px;
//           border-bottom: 1px solid #f1f5f9; margin-bottom: 18px; text-decoration: none;
//         }
//         .modern-brand span { font-weight: 700; color: #0fa462; font-size: 1.2rem; }
//         .modern-nav-menu { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }
//         .modern-nav-item {
//           display: flex; align-items: center; justify-content: space-between;
//           padding: 11px 14px; color: #475569; text-decoration: none; border-radius: 10px;
//           font-weight: 600; font-size: .9rem; background: none; border: none;
//           width: 100%; text-align: left; cursor: pointer;
//         }
//         .modern-nav-item:hover { background: #f0fdf4; color: #0fa462; }
//         .modern-nav-item.active { background: #0fa462; color: #fff; }
//         .modern-link-content { display: flex; align-items: center; gap: 12px; }
//         .modern-submenu { list-style: none; padding: 6px 0 6px 32px; display: flex; flex-direction: column; gap: 4px; }
//         .modern-submenu button, .modern-submenu a {
//           color: #64748b; text-decoration: none; font-size: .85rem; padding: 7px 12px;
//           border-radius: 8px; display: block; font-weight: 500; background: none;
//           border: none; text-align: left; width: 100%; cursor: pointer;
//         }
//         .modern-submenu button:hover, .modern-submenu a:hover { background: #f0fdf4; color: #0fa462; }
//         .sidebar-footer { margin-top: auto; border-top: 1px solid #f1f5f9; padding-top: 16px; display: flex; flex-direction: column; gap: 12px; }
//         .user-profile-card { display: flex; align-items: center; gap: 12px; padding: 10px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0; }
//         .user-avatar { width: 38px; height: 38px; background: #dcfce7; color: #0fa462; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; }
//         .user-info { display: flex; flex-direction: column; overflow: hidden; }
//         .user-name { font-weight: 600; font-size: .85rem; color: #1e293b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
//         .user-role { font-size: .7rem; color: #64748b; font-weight: 500; }
//         .modern-logout-btn { display: flex; align-items: center; gap: 10px; padding: 8px 12px; color: #ef4444; text-decoration: none; font-weight: 600; font-size: .88rem; border-radius: 8px; }
//         .modern-logout-btn:hover { background: #fef2f2; }
//         .main-workspace { margin-left: 270px; width: calc(100% - 270px); padding: 32px; }
//         .address-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 18px; transition: .2s; cursor: pointer; }
//         .address-card.selected { border: 2px solid #0fa462; background: #f0fdf4; box-shadow: 0 8px 24px #0fa46220; }
//         .modal-body-custom input, .modal-body-custom select, .modal-body-custom textarea {
//           color: #fff !important; background: #1e293b !important; border: 1px solid #475569 !important;
//         }
//         .modal-body-custom input::placeholder, .modal-body-custom textarea::placeholder { color: #94a3b8 !important; opacity: 1; }
//         .modal-body-custom option { background: #1e293b; color: #fff; }
//         .modal-body-custom input:focus, .modal-body-custom select:focus, .modal-body-custom textarea:focus {
//           border-color: #0fa462 !important; box-shadow: 0 0 0 2px #0fa46240 !important;
//         }
//         .modal-body-custom input:-webkit-autofill {
//           -webkit-box-shadow: 0 0 0 30px #1e293b inset !important;
//           -webkit-text-fill-color: #fff !important;
//         }
//         @media (max-width: 900px) {
//           .modern-sidebar { width: 230px; }
//           .main-workspace { margin-left: 230px; width: calc(100% - 230px); padding: 20px; }
//         }
//         @media (max-width: 650px) {
//           .delivery-address-page { display: block; }
//           .modern-sidebar { position: relative; width: 100%; height: auto; max-height: none; }
//           .main-workspace { margin-left: 0; width: 100%; padding: 16px; }
//         }
//       `}</style>

//       {/* COMPLETE SIDE MENU */}
//       <aside className="modern-sidebar">
//         <div>
//           <Link to="/dashboards" className="modern-brand">
//             <img src="/AKMedizostore.png" alt="AK Medistore logo" width="36" height="36" style={{ objectFit: "contain" }} />
//             <span>AK Medistore</span>
//           </Link>

//           <ul className="modern-nav-menu">
//             <li>
//               <button className={`modern-nav-item ${openDashboard ? "active" : ""}`} onClick={() => setOpenDashboard((v) => !v)}>
//                 <span className="modern-link-content"><i className="fa-solid fa-chart-pie" />Dashboard</span>
//                 <i className={`fa-solid ${openDashboard ? "fa-chevron-down" : "fa-chevron-right"}`} />
//               </button>
//               {openDashboard && (
//                 <ul className="modern-submenu">
//                   <li><button onClick={() => fetchModalData("med", "AllMedicationtracker")}>Medication Tracker</button></li>
//                   <li><button onClick={() => fetchModalData("test", "AllTestReports")}>Test Reports</button></li>
//                   <li><button onClick={() => fetchModalData("health", "AllHealthHistory")}>Health History</button></li>
//                   <li><button onClick={() => fetchModalData("monthly", "AllMonthlyProgress")}>Monthly Progress</button></li>
//                   <li><button onClick={() => fetchModalData("prescriptions", "AllPrescriptions")}>Prescriptions</button></li>
//                   <li><button onClick={() => fetchModalData("history", "AllHistory")}>History</button></li>
//                   <li><button onClick={() => fetchModalData("support", "AllticketHelpSupport")}>Help &amp; Support</button></li>
//                   <li><button onClick={() => setActiveModal("settings")}>Settings</button></li>
//                   <li><button onClick={() => fetchModalData("lab", "AllOffersAsync")} style={{ color: "#0fa462", fontWeight: 700 }}>🧪 LAB TEST PANEL</button></li>
//                 </ul>
//               )}
//             </li>

//             <li>
//               <button className="modern-nav-item" onClick={() => setOpenMasterUpdate((v) => !v)}>
//                 <span className="modern-link-content"><i className="fa-solid fa-pen-to-square" />Master Update</span>
//                 <i className={`fa-solid ${openMasterUpdate ? "fa-chevron-down" : "fa-chevron-right"}`} />
//               </button>
//               {openMasterUpdate && (
//                 <ul className="modern-submenu">
//                   <li><button onClick={() => navigate("/deliveryaddress")}>Delivery Address</button></li>
//                   <li><button onClick={() => navigate("/addbankrefundableamounts")}>Refund Bank Details</button></li>
//                   <li><Link to="/bankdetailsrefundlist"><i className="fas fa-undo me-2" />Bank Details Refund List</Link></li>
//                 </ul>
//               )}
//             </li>

//             <li><Link to="/medicinedisplay" className="modern-nav-item"><span className="modern-link-content"><i className="fa-solid fa-pills" />Medicines</span></Link></li>
//             <li>
//               <Link to="/carts" className="modern-nav-item">
//                 <span className="modern-link-content"><i className="fa-solid fa-shopping-cart" />My Cart</span>
//                 {cartItems.length > 0 && <span style={{ background: "#ef4444", color: "#fff", padding: "2px 8px", borderRadius: 12, fontSize: 11, fontWeight: 700 }}>{cartItems.length}</span>}
//               </Link>
//             </li>
//             <li><Link to="/order" className="modern-nav-item"><span className="modern-link-content"><i className="fa-solid fa-truck" />Orders</span></Link></li>
//             <li><Link to="/customeraddmedicines" className="modern-nav-item"><span className="modern-link-content"><i className="fa-solid fa-circle-exclamation" />Unavailable Medicines</span></Link></li>
//             <li><Link to="/profile" className="modern-nav-item"><span className="modern-link-content"><i className="fa-solid fa-user" />Customer Profile</span></Link></li>
//           </ul>
//         </div>

//         <div className="sidebar-footer">
//           <div className="user-profile-card">
//             <div className="user-avatar">{user?.firstName?.charAt(0)?.toUpperCase() || "U"}</div>
//             <div className="user-info">
//               <span className="user-name">{user ? `${user.firstName || ""} ${user.lastName || ""}`.trim() : "Guest User"}</span>
//               <span className="user-role">Customer Account</span>
//             </div>
//           </div>
//           <Link to="/header" className="modern-logout-btn"><i className="fa-solid fa-right-from-bracket" />Log Out</Link>
//         </div>
//       </aside>

//       {/* MAIN CONTENT */}
//       <main className="main-workspace">
//         <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4 pb-3 border-bottom">
//           <h4 className="fw-bold m-0 d-flex align-items-center gap-2"><MapPin className="text-success" />My Delivery Addresses</h4>
//           <button className="btn btn-success px-4 rounded-pill fw-bold" onClick={openAddModal}><Plus size={18} /> ADD NEW</button>
//         </div>

//         <div className="row">
//           {addresses.length === 0 ? (
//             <div className="text-center text-muted py-5">No delivery addresses found. Click “ADD NEW” to create one.</div>
//           ) : addresses.map((addr, index) => (
//             <div className="col-12 mb-3" key={addr.patient_CustomerId}>
//               <div className={`address-card p-4 ${selectedIndex === index ? "selected" : ""}`} onClick={() => setSelectedIndex(index)}>
//                 <div className="d-flex justify-content-between gap-3">
//                   <div className="w-100">
//                     <div className="d-flex align-items-center gap-2 mb-2 flex-wrap">
//                       <span className="badge bg-secondary text-uppercase">{getAddressType(addr)}</span>
//                       <span className="badge bg-dark border border-success text-success">{addr.gender || "N/A"}</span>
//                     </div>
//                     <h6 className="fw-bold mb-1">{addr.fullName}</h6>
//                     <div className="small text-secondary mb-1"><Mail size={14} className="me-2" />{addr.email}</div>
//                     <div className="small text-info mb-1"><Phone size={14} className="me-2" />{addr.phoneNumber}</div>
//                     <div className="small text-secondary mb-3"><Navigation size={14} className="me-2" />{addr.address}</div>
//                     <div className="pt-2 border-top row g-0 text-center">
//                       <div className="col-4 border-end"><small className="d-block text-muted">CITY</small><span className="text-success small">{addr.customerCity || "N/A"}</span></div>
//                       <div className="col-4 border-end"><small className="d-block text-muted">STATE</small><span className="small">{addr.customerState || "N/A"}</span></div>
//                       <div className="col-4"><small className="d-block text-muted">PIN</small><span className="text-warning small">{addr.customerZipCode || "N/A"}</span></div>
//                     </div>
//                   </div>
//                   <div className="d-flex flex-column gap-2">
//                     <button className="btn btn-sm btn-outline-info border-0" title="Edit address" onClick={(event) => { event.stopPropagation(); openEditModal(addr); }}><Edit size={18} /></button>
//                     <button className="btn btn-sm btn-outline-danger border-0" title="Delete address" onClick={(event) => { event.stopPropagation(); handleDelete(addr.patient_CustomerId); }}><Trash2 size={18} /></button>
//                   </div>
//                 </div>
//                 {selectedIndex === index && (
//                   <button className="btn btn-success w-100 mt-3 fw-bold py-2" onClick={(event) => { event.stopPropagation(); handleDeliverHere(addr, index); }}>
//                     DELIVER HERE <ChevronRight size={16} />
//                   </button>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       </main>

//       {/* ADD / EDIT ADDRESS MODAL */}
//       {(showAddPopup || showEditPopup) && (
//         <div className="modal-overlay d-flex justify-content-center align-items-center p-3" style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.82)", zIndex: 1200 }}>
//           <div className="bg-dark p-4 rounded-4 border border-secondary shadow-lg overflow-auto modal-body-custom" style={{ width: "100%", maxWidth: 520, maxHeight: "92vh" }}>
//             <div className="d-flex justify-content-between align-items-center mb-3">
//               <h5 className="text-success fw-bold m-0">{showEditPopup ? "✏️ Edit Address" : "🏠 Add New Address"}</h5>
//               <button className="btn btn-sm text-white" onClick={closeAddressModal}><X size={20} /></button>
//             </div>

//             <div className="row g-3">
//               <div className="col-12">
//                 <label className="small text-light mb-2 d-block fw-semibold">Save Address As:</label>
//                 <div className="d-flex gap-2">
//                   {["Home", "Office", "Other"].map((type) => (
//                     <button key={type} type="button" className={`btn btn-sm flex-fill fw-bold ${currentType === type ? "btn-success" : "btn-outline-secondary text-white"}`} onClick={() => handleTypeChange(type)}>
//                       {type}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               <div className="col-12">
//                 <label className="small text-light mb-1">Full Name</label>
//                 <input className="form-control" value={activeAddress?.fullName || ""} onChange={(e) => updateActiveAddress("fullName", e.target.value)} placeholder="Enter full name" />
//               </div>

//               <div className="col-md-6">
//                 <label className="small text-light mb-1">Gender</label>
//                 <select className="form-control" value={activeAddress?.gender || "selectgender"} onChange={(e) => updateActiveAddress("gender", e.target.value)}>
//                   <option value="selectgender">Select Gender</option>
//                   <option value="Male">Male</option>
//                   <option value="Female">Female</option>
//                   <option value="Other">Other</option>
//                 </select>
//               </div>

//               <div className="col-md-6">
//                 <label className="small text-light mb-1">Age</label>
//                 <input type="number" min="1" max="120" className="form-control" value={activeAddress?.age ?? ""} onChange={(e) => updateActiveAddress("age", e.target.value)} placeholder="Age" />
//               </div>

//               <div className="col-md-6">
//                 <label className="small text-light mb-1">Email</label>
//                 <input type="email" className="form-control" value={activeAddress?.email || ""} onChange={(e) => updateActiveAddress("email", e.target.value)} placeholder="Email" />
//               </div>

//               <div className="col-md-6">
//                 <label className="small text-light mb-1">Phone Number</label>
//                 <input type="tel" inputMode="numeric" maxLength={10} className="form-control" value={activeAddress?.phoneNumber || ""} onChange={(e) => updateActiveAddress("phoneNumber", e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="10-digit phone number" />
//               </div>

//               <div className="col-12">
//                 <label className="small text-light mb-1">Street Address</label>
//                 <textarea rows={2} className="form-control" value={activeAddress?.address || ""} onChange={(e) => updateActiveAddress("address", e.target.value)} placeholder="House no, street, landmark" />
//               </div>

//               <div className="col-md-4">
//                 <label className="small text-light mb-1">PIN Code</label>
//                 <input type="text" inputMode="numeric" maxLength={6} className="form-control" value={activeAddress?.customerZipCode || ""} onChange={(e) => updateActiveAddress("customerZipCode", e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="6 digits" />
//                 {pincodeLoading && <small className="text-info">Checking PIN...</small>}
//               </div>

//               <div className="col-md-4">
//                 <label className="small text-light mb-1">City / District</label>
//                 <input className="form-control" readOnly value={activeAddress?.customerCity || ""} placeholder="Auto-filled" />
//               </div>

//               <div className="col-md-4">
//                 <label className="small text-light mb-1">State</label>
//                 <input className="form-control" readOnly value={activeAddress?.customerState || ""} placeholder="Auto-filled" />
//               </div>

//               {pincodeMessage && <div className={`col-12 small ${pincodeMessage.includes("Bihar delivery") ? "text-success" : "text-warning"}`}>{pincodeMessage}</div>}

//               <div className="col-12 mt-3 d-flex gap-2">
//                 <button className="btn btn-secondary flex-fill" onClick={closeAddressModal} disabled={saving}>Cancel</button>
//                 <button className="btn btn-success flex-fill fw-bold" onClick={() => handleFinalSave(showEditPopup)} disabled={saving}>
//                   {saving ? "Saving..." : "Save Address"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* SIDE MENU DASHBOARD MODAL */}
//       {activeModal && (
//         <div className="modal-overlay d-flex justify-content-center align-items-center p-3" style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.75)", zIndex: 1300 }}>
//           <div className="bg-white rounded-4 shadow-lg p-4" style={{ width: "100%", maxWidth: 750, maxHeight: "85vh", overflow: "auto" }}>
//             <div className="d-flex justify-content-between align-items-center mb-3">
//               <h5 className="m-0 text-success fw-bold">{activeModal === "settings" ? "Settings" : `${activeModal} Details`}</h5>
//               <button className="btn btn-sm btn-outline-secondary" onClick={closeDashboardModal}><X size={18} /></button>
//             </div>
//             {activeModal === "settings" ? (
//               <p className="text-muted mb-0">Account settings section.</p>
//             ) : modalData.length === 0 ? (
//               <p className="text-muted mb-0">No records found.</p>
//             ) : (
//               <div className="table-responsive">
//                 <table className="table table-striped table-sm align-middle">
//                   <thead><tr>{Object.keys(modalData[0] || {}).slice(0, 6).map((key) => <th key={key}>{key}</th>)}</tr></thead>
//                   <tbody>
//                     {modalData.map((row, rowIndex) => (
//                       <tr key={rowIndex}>{Object.keys(modalData[0] || {}).slice(0, 6).map((key) => <td key={key}>{String(row[key] ?? "")}</td>)}</tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


//3/


import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../User/CartContext";
import {
  X, Trash2, Edit, Plus, MapPin, Navigation, Phone, Mail,
  ChevronRight, Home, Briefcase, User as UserIcon
} from "lucide-react";

const API = "https://ecommerencesite.onrender.com/api/Patient_CustomerAPI";

const PINCODE_API = "https://api.postalpincode.in/pincode";

// Configure these in your Vite .env file for the actual Minute store.
// Example (replace with your real store's city/state):
// VITE_MINUTE_STORE_CITY=YourStoreCity
// VITE_MINUTE_STORE_STATE=YourStoreState
const MINUTE_STORE_CITY = String(import.meta.env.VITE_MINUTE_STORE_CITY || "").trim();
const MINUTE_STORE_STATE = String(import.meta.env.VITE_MINUTE_STORE_STATE || "").trim();

const normalizeLocation = (value) =>
  String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

const getDeliveryMode = () => {
  try {
    const query = new URLSearchParams(window.location.search);
    const queryMode = query.get("deliveryType");
    const savedMode =
      localStorage.getItem("selectedDeliveryType") ||
      localStorage.getItem("deliveryType");
    const mode = String(queryMode || savedMode || "Medicine").trim().toLowerCase();
    return mode === "minute" ? "Minute" : "Medicine";
  } catch {
    return "Medicine";
  }
};

const isPinInMinuteStoreArea = (postOffice) => {
  if (!postOffice || !MINUTE_STORE_CITY || !MINUTE_STORE_STATE) return false;

  const cityCandidates = [
    postOffice.District,
    postOffice.Block,
    postOffice.Name,
    postOffice.Division
  ]
    .filter(Boolean)
    .map(normalizeLocation);

  return (
    cityCandidates.includes(normalizeLocation(MINUTE_STORE_CITY)) &&
    normalizeLocation(postOffice.State) === normalizeLocation(MINUTE_STORE_STATE)
  );
};

const emptyAddress = (email = "") => ({
  fullName: "",
  gender: "selectgender",
  email,
  phoneNumber: "",
  address: "",
  customerCity: "",
  customerState: "",
  customerZipCode: "",
  age: "",
  addressType: "Home",
  AddressType: "Home"
});

const getAddressType = (address) =>
  address?.addressType || address?.AddressType || "Home";

const normalizeEmail = (value) => String(value || "").trim().toLowerCase();

export default function DeliveryAddress() {
  const navigate = useNavigate();
  const { setSelectedAddress, cartItems = [] } = useCart();

  const [addresses, setAddresses] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pincodeLoading, setPincodeLoading] = useState(false);
  const [pincodeMessage, setPincodeMessage] = useState("");
  const [deliveryMode, setDeliveryMode] = useState(getDeliveryMode);
  const [verifiedPin, setVerifiedPin] = useState("");
  const [verifiedPostOffice, setVerifiedPostOffice] = useState(null);

  const [openDashboard, setOpenDashboard] = useState(true);
  const [openMasterUpdate, setOpenMasterUpdate] = useState(true);
  const [showAddPopup, setShowAddPopup] = useState(false);
  const [showEditPopup, setShowEditPopup] = useState(false);
  const [editData, setEditData] = useState(null);

  const [activeModal, setActiveModal] = useState(null);
  const [modalData, setModalData] = useState([]);

  const [user] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const initialForm = useMemo(
    () => emptyAddress(user?.email || ""),
    [user?.email]
  );
  const [formData, setFormData] = useState(initialForm);

  const isEditing = showEditPopup;
  const activeAddress = isEditing ? editData : formData;
  const currentType = getAddressType(activeAddress);

  const updateActiveAddress = (field, value) => {
    if (isEditing) {
      setEditData((previous) => ({ ...previous, [field]: value }));
    } else {
      setFormData((previous) => ({ ...previous, [field]: value }));
    }
  };

  const handleTypeChange = (type) => {
    updateActiveAddress("addressType", type);
    updateActiveAddress("AddressType", type);
  };

  const closeAddressModal = () => {
    setShowAddPopup(false);
    setShowEditPopup(false);
    setEditData(null);
    setPincodeMessage("");
    setVerifiedPin("");
    setVerifiedPostOffice(null);
  };

  const openAddModal = () => {
    setFormData(emptyAddress(user?.email || ""));
    setEditData(null);
    setShowEditPopup(false);
    setShowAddPopup(true);
    setPincodeMessage("");
    setVerifiedPin("");
    setVerifiedPostOffice(null);
  };

  const openEditModal = (address) => {
    const normalized = {
      ...emptyAddress(user?.email || ""),
      ...address,
      addressType: getAddressType(address),
      AddressType: getAddressType(address),
      customerZipCode: String(address?.customerZipCode || "")
    };
    setEditData(normalized);
    setShowAddPopup(false);
    setShowEditPopup(true);
    setPincodeMessage("");
    setVerifiedPin("");
    setVerifiedPostOffice(null);
  };

  const fetchModalData = async (type, endpoint) => {
    setActiveModal(type);
    try {
      const response = await axios.get(`${API}/${endpoint}`);
      const data = response.data?.data ?? response.data;
      setModalData(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Dashboard modal fetch error:", error);
      setModalData([]);
      alert("Unable to load this section. Please try again.");
    }
  };

  // Auto-fill city/state by PIN. This does not prevent saving an address
  // outside Bihar; medicine availability should be checked on the medicine
  // listing/cart using the selected delivery PIN.
  useEffect(() => {
    const zip = String(activeAddress?.customerZipCode || "").replace(/\D/g, "");
    if (zip.length !== 6) {
      setPincodeMessage("");
      setPincodeLoading(false);
      setVerifiedPin("");
      setVerifiedPostOffice(null);
      return;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      setPincodeLoading(true);
      setPincodeMessage("");
      try {
        const response = await axios.get(`${PINCODE_API}/${zip}`);
        const result = response.data?.[0];

        if (cancelled) return;

        if (result?.Status === "Success" && result?.PostOffice?.length) {
          const office = result.PostOffice[0];
          const cityState = {
            customerCity: office.District || office.Block || office.Name || "",
            customerState: office.State || ""
          };

          setVerifiedPin(zip);
          setVerifiedPostOffice(office);

          if (isEditing) {
            setEditData((previous) => ({ ...previous, ...cityState }));
          } else {
            setFormData((previous) => ({ ...previous, ...cityState }));
          }

          if (deliveryMode === "Minute") {
            if (!MINUTE_STORE_CITY || !MINUTE_STORE_STATE) {
              setPincodeMessage(
                "PIN verified. Configure VITE_MINUTE_STORE_CITY and VITE_MINUTE_STORE_STATE to validate Minute's local delivery area."
              );
            } else if (isPinInMinuteStoreArea(office)) {
              setPincodeMessage(
                "PIN verified. This PIN is in the configured Minute store's local City/State. Medicine stock must still be checked."
              );
            } else {
              setPincodeMessage(
                "Minute delivery is not available outside the configured local City/State."
              );
            }
          } else {
            setPincodeMessage(
              "PIN verified. Normal Medicine delivery may be inter-state; actual serviceability must be confirmed by the delivery API."
            );
          }
        } else {
          setVerifiedPin("");
          setVerifiedPostOffice(null);
          setPincodeMessage("Invalid PIN code. Please check the 6-digit PIN.");
        }
      } catch (error) {
        if (!cancelled) {
          console.error("PIN lookup error:", error);
          setPincodeMessage("Could not verify PIN right now. Please try again.");
        }
      } finally {
        if (!cancelled) setPincodeLoading(false);
      }
    }, 450);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [activeAddress?.customerZipCode, isEditing, deliveryMode]);

  const fetchAddresses = useCallback(async () => {
    if (!user?.email) {
      setAddresses([]);
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(`${API}/GetAllPatients_Customers`);
      const raw = response.data?.data ?? response.data;
      const list = Array.isArray(raw) ? raw : [];

      const filtered = list.filter(
        (item) => normalizeEmail(item.email) === normalizeEmail(user.email)
      );

      filtered.sort(
        (a, b) =>
          Number(a.patient_CustomerId || 0) - Number(b.patient_CustomerId || 0)
      );
      setAddresses(filtered);
    } catch (error) {
      console.error("Address fetch error:", error);
      setAddresses([]);
    } finally {
      setLoading(false);
    }
  }, [user?.email]);

  useEffect(() => {
    fetchAddresses();
  }, [fetchAddresses]);

  const handleFinalSave = async (isUpdate) => {
    const data = isUpdate ? editData : formData;
    if (!data) return;

    const requiredFields = [
      ["fullName", "Please enter full name."],
      ["phoneNumber", "Please enter phone number."],
      ["address", "Please enter street address."],
      ["customerZipCode", "Please enter PIN code."]
    ];

    for (const [field, message] of requiredFields) {
      if (!String(data[field] || "").trim()) {
        alert(message);
        return;
      }
    }

    const phone = String(data.phoneNumber).replace(/\D/g, "");
    const pin = String(data.customerZipCode).replace(/\D/g, "");

    if (phone.length !== 10) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }
    if (pin.length !== 6) {
      alert("Please enter a valid 6-digit PIN code.");
      return;
    }

    if (verifiedPin !== pin || !verifiedPostOffice) {
      alert("Please wait until the PIN code is verified, then save the address.");
      return;
    }

    const addressType = getAddressType(data);
    const payload = {
      ...data,
      phoneNumber: phone,
      customerZipCode: pin,
      addressType,
      AddressType: addressType,
      patient_CustomerId: isUpdate ? data.patient_CustomerId : 0
    };

    setSaving(true);
    try {
      if (isUpdate) {
        await axios.put(`${API}/UpdatePatient_Customer`, payload);
      } else {
        await axios.post(`${API}/AddPatient_Customer`, payload);
      }

      closeAddressModal();
      setFormData(emptyAddress(user?.email || ""));
      await fetchAddresses();
      alert("Address saved successfully.");
    } catch (error) {
      console.error("Save address error:", error.response || error);
      alert(
        error.response?.data?.message ||
          "Address could not be saved. Please check the API and try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this address?")) return;

    try {
      await axios.delete(`${API}/DeletePatient/${id}`);
      if (selectedIndex !== null) setSelectedIndex(null);
      await fetchAddresses();
      alert("Address deleted successfully.");
    } catch (error) {
      console.error("Delete address error:", error.response || error);
      alert("Failed to delete address. Please check the API route.");
    }
  };

  const handleDeliverHere = (address, index) => {
    const pin = String(address?.customerZipCode || "").replace(/\D/g, "");

    if (deliveryMode === "Minute") {
      if (!MINUTE_STORE_CITY || !MINUTE_STORE_STATE) {
        alert(
          "Minute store City/State is not configured. Set VITE_MINUTE_STORE_CITY and VITE_MINUTE_STORE_STATE in your .env file."
        );
        return;
      }

      // Re-check saved address PIN from the postal service before delivery.
      axios
        .get(`${PINCODE_API}/${pin}`)
        .then((response) => {
          const result = response.data?.[0];
          const office = result?.Status === "Success" ? result.PostOffice?.[0] : null;

          if (!office || !isPinInMinuteStoreArea(office)) {
            alert(
              "Minute delivery is available only in the configured local City and State. Choose Medicine delivery for inter-state delivery."
            );
            return;
          }

          const addressWithMode = { ...address, deliveryMode };
          localStorage.setItem("selectedDeliveryType", deliveryMode);
          setSelectedIndex(index);
          setSelectedAddress(addressWithMode);
          navigate("/carts");
        })
        .catch((error) => {
          console.error("PIN verification before delivery failed:", error);
          alert("Unable to verify this PIN. Please try again.");
        });

      return;
    }

    const addressWithMode = { ...address, deliveryMode };
    localStorage.setItem("selectedDeliveryType", deliveryMode);
    setSelectedIndex(index);
    setSelectedAddress(addressWithMode);
    navigate("/carts");
  };

  const closeDashboardModal = () => {
    setActiveModal(null);
    setModalData([]);
  };

  if (loading) {
    return (
      <div className="vh-100 d-flex justify-content-center align-items-center text-success fw-bold">
        Loading delivery addresses...
      </div>
    );
  }

  return (
    <div className="dashboard-container delivery-address-page">
      <style>{`
        * { box-sizing: border-box; }
        .delivery-address-page {
          display: flex; min-height: 100vh; background: #f4f7f6;
          font-family: Inter, Arial, sans-serif; color: #1e293b;
        }
        .modern-sidebar {
          width: 270px; height: 100vh; background: #fff;
          border-right: 1px solid #e2e8f0; display: flex; flex-direction: column;
          justify-content: space-between; padding: 24px 18px; position: fixed;
          left: 0; top: 0; z-index: 1000; overflow-y: auto;
        }
        .modern-brand {
          display: flex; align-items: center; gap: 12px; padding-bottom: 18px;
          border-bottom: 1px solid #f1f5f9; margin-bottom: 18px; text-decoration: none;
        }
        .modern-brand span { font-weight: 700; color: #0fa462; font-size: 1.2rem; }
        .modern-nav-menu { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }
        .modern-nav-item {
          display: flex; align-items: center; justify-content: space-between;
          padding: 11px 14px; color: #475569; text-decoration: none; border-radius: 10px;
          font-weight: 600; font-size: .9rem; background: none; border: none;
          width: 100%; text-align: left; cursor: pointer;
        }
        .modern-nav-item:hover { background: #f0fdf4; color: #0fa462; }
        .modern-nav-item.active { background: #0fa462; color: #fff; }
        .modern-link-content { display: flex; align-items: center; gap: 12px; }
        .modern-submenu { list-style: none; padding: 6px 0 6px 32px; display: flex; flex-direction: column; gap: 4px; }
        .modern-submenu button, .modern-submenu a {
          color: #64748b; text-decoration: none; font-size: .85rem; padding: 7px 12px;
          border-radius: 8px; display: block; font-weight: 500; background: none;
          border: none; text-align: left; width: 100%; cursor: pointer;
        }
        .modern-submenu button:hover, .modern-submenu a:hover { background: #f0fdf4; color: #0fa462; }
        .sidebar-footer { margin-top: auto; border-top: 1px solid #f1f5f9; padding-top: 16px; display: flex; flex-direction: column; gap: 12px; }
        .user-profile-card { display: flex; align-items: center; gap: 12px; padding: 10px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0; }
        .user-avatar { width: 38px; height: 38px; background: #dcfce7; color: #0fa462; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; }
        .user-info { display: flex; flex-direction: column; overflow: hidden; }
        .user-name { font-weight: 600; font-size: .85rem; color: #1e293b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .user-role { font-size: .7rem; color: #64748b; font-weight: 500; }
        .modern-logout-btn { display: flex; align-items: center; gap: 10px; padding: 8px 12px; color: #ef4444; text-decoration: none; font-weight: 600; font-size: .88rem; border-radius: 8px; }
        .modern-logout-btn:hover { background: #fef2f2; }
        .main-workspace { margin-left: 270px; width: calc(100% - 270px); padding: 32px; }
        .address-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 18px; transition: .2s; cursor: pointer; }
        .address-card.selected { border: 2px solid #0fa462; background: #f0fdf4; box-shadow: 0 8px 24px #0fa46220; }
        .modal-body-custom input, .modal-body-custom select, .modal-body-custom textarea {
          color: #fff !important; background: #1e293b !important; border: 1px solid #475569 !important;
        }
        .modal-body-custom input::placeholder, .modal-body-custom textarea::placeholder { color: #94a3b8 !important; opacity: 1; }
        .modal-body-custom option { background: #1e293b; color: #fff; }
        .modal-body-custom input:focus, .modal-body-custom select:focus, .modal-body-custom textarea:focus {
          border-color: #0fa462 !important; box-shadow: 0 0 0 2px #0fa46240 !important;
        }
        .modal-body-custom input:-webkit-autofill {
          -webkit-box-shadow: 0 0 0 30px #1e293b inset !important;
          -webkit-text-fill-color: #fff !important;
        }
        @media (max-width: 900px) {
          .modern-sidebar { width: 230px; }
          .main-workspace { margin-left: 230px; width: calc(100% - 230px); padding: 20px; }
        }
        @media (max-width: 650px) {
          .delivery-address-page { display: block; }
          .modern-sidebar { position: relative; width: 100%; height: auto; max-height: none; }
          .main-workspace { margin-left: 0; width: 100%; padding: 16px; }
        }
      `}</style>

      {/* COMPLETE SIDE MENU */}
      <aside className="modern-sidebar">
        <div>
          <Link to="/dashboards" className="modern-brand">
            <img src="/AKMedizostore.png" alt="AK Medistore logo" width="36" height="36" style={{ objectFit: "contain" }} />
            <span>AK Medistore</span>
          </Link>

          <ul className="modern-nav-menu">
            <li>
              <button className={`modern-nav-item ${openDashboard ? "active" : ""}`} onClick={() => setOpenDashboard((v) => !v)}>
                <span className="modern-link-content"><i className="fa-solid fa-chart-pie" />Dashboard</span>
                <i className={`fa-solid ${openDashboard ? "fa-chevron-down" : "fa-chevron-right"}`} />
              </button>
              {openDashboard && (
                <ul className="modern-submenu">
                  <li><button onClick={() => fetchModalData("med", "AllMedicationtracker")}>Medication Tracker</button></li>
                  <li><button onClick={() => fetchModalData("test", "AllTestReports")}>Test Reports</button></li>
                  <li><button onClick={() => fetchModalData("health", "AllHealthHistory")}>Health History</button></li>
                  <li><button onClick={() => fetchModalData("monthly", "AllMonthlyProgress")}>Monthly Progress</button></li>
                  <li><button onClick={() => fetchModalData("prescriptions", "AllPrescriptions")}>Prescriptions</button></li>
                  <li><button onClick={() => fetchModalData("history", "AllHistory")}>History</button></li>
                  <li><button onClick={() => fetchModalData("support", "AllticketHelpSupport")}>Help &amp; Support</button></li>
                  <li><button onClick={() => setActiveModal("settings")}>Settings</button></li>
                  <li><button onClick={() => fetchModalData("lab", "AllOffersAsync")} style={{ color: "#0fa462", fontWeight: 700 }}>🧪 LAB TEST PANEL</button></li>
                </ul>
              )}
            </li>

            <li>
              <button className="modern-nav-item" onClick={() => setOpenMasterUpdate((v) => !v)}>
                <span className="modern-link-content"><i className="fa-solid fa-pen-to-square" />Master Update</span>
                <i className={`fa-solid ${openMasterUpdate ? "fa-chevron-down" : "fa-chevron-right"}`} />
              </button>
              {openMasterUpdate && (
                <ul className="modern-submenu">
                  <li><button onClick={() => navigate("/deliveryaddress")}>Delivery Address</button></li>
                  <li><button onClick={() => navigate("/addbankrefundableamounts")}>Refund Bank Details</button></li>
                  <li><Link to="/bankdetailsrefundlist"><i className="fas fa-undo me-2" />Bank Details Refund List</Link></li>
                </ul>
              )}
            </li>

            <li><Link to="/medicinedisplay" className="modern-nav-item"><span className="modern-link-content"><i className="fa-solid fa-pills" />Medicines</span></Link></li>
            <li>
              <Link to="/carts" className="modern-nav-item">
                <span className="modern-link-content"><i className="fa-solid fa-shopping-cart" />My Cart</span>
                {cartItems.length > 0 && <span style={{ background: "#ef4444", color: "#fff", padding: "2px 8px", borderRadius: 12, fontSize: 11, fontWeight: 700 }}>{cartItems.length}</span>}
              </Link>
            </li>
            <li><Link to="/order" className="modern-nav-item"><span className="modern-link-content"><i className="fa-solid fa-truck" />Orders</span></Link></li>
            <li><Link to="/customeraddmedicines" className="modern-nav-item"><span className="modern-link-content"><i className="fa-solid fa-circle-exclamation" />Unavailable Medicines</span></Link></li>
            <li><Link to="/profile" className="modern-nav-item"><span className="modern-link-content"><i className="fa-solid fa-user" />Customer Profile</span></Link></li>
          </ul>
        </div>

        <div className="sidebar-footer">
          <div className="user-profile-card">
            <div className="user-avatar">{user?.firstName?.charAt(0)?.toUpperCase() || "U"}</div>
            <div className="user-info">
              <span className="user-name">{user ? `${user.firstName || ""} ${user.lastName || ""}`.trim() : "Guest User"}</span>
              <span className="user-role">Customer Account</span>
            </div>
          </div>
          <Link to="/header" className="modern-logout-btn"><i className="fa-solid fa-right-from-bracket" />Log Out</Link>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-workspace">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4 pb-3 border-bottom">
          <h4 className="fw-bold m-0 d-flex align-items-center gap-2"><MapPin className="text-success" />My Delivery Addresses</h4>
          <div className="d-flex align-items-center gap-2 flex-wrap">
            <label htmlFor="deliveryModeSelect" className="small fw-semibold mb-0">Delivery Type</label>
            <select
              id="deliveryModeSelect"
              className="form-select form-select-sm"
              style={{ width: 170 }}
              value={deliveryMode}
              onChange={(event) => {
                const mode = event.target.value;
                setDeliveryMode(mode);
                localStorage.setItem("selectedDeliveryType", mode);
                setPincodeMessage("");
                setVerifiedPin("");
                setVerifiedPostOffice(null);
              }}
            >
              <option value="Minute">Minute</option>
              <option value="Medicine">Medicine</option>
            </select>
            <button className="btn btn-success px-4 rounded-pill fw-bold" onClick={openAddModal}><Plus size={18} /> ADD NEW</button>
          </div>
        </div>

        <div className={`alert ${deliveryMode === "Minute" ? "alert-warning" : "alert-info"} py-2 small`}>
          {deliveryMode === "Minute"
            ? "Minute delivery is local-only. The PIN must match the configured Minute store City and State; medicine availability also depends on local stock."
            : "Medicine delivery supports local and inter-state orders where the destination PIN is serviceable."}
        </div>

        <div className="row">
          {addresses.length === 0 ? (
            <div className="text-center text-muted py-5">No delivery addresses found. Click “ADD NEW” to create one.</div>
          ) : addresses.map((addr, index) => (
            <div className="col-12 mb-3" key={addr.patient_CustomerId}>
              <div className={`address-card p-4 ${selectedIndex === index ? "selected" : ""}`} onClick={() => setSelectedIndex(index)}>
                <div className="d-flex justify-content-between gap-3">
                  <div className="w-100">
                    <div className="d-flex align-items-center gap-2 mb-2 flex-wrap">
                      <span className="badge bg-secondary text-uppercase">{getAddressType(addr)}</span>
                      <span className="badge bg-dark border border-success text-success">{addr.gender || "N/A"}</span>
                    </div>
                    <h6 className="fw-bold mb-1">{addr.fullName}</h6>
                    <div className="small text-secondary mb-1"><Mail size={14} className="me-2" />{addr.email}</div>
                    <div className="small text-info mb-1"><Phone size={14} className="me-2" />{addr.phoneNumber}</div>
                    <div className="small text-secondary mb-3"><Navigation size={14} className="me-2" />{addr.address}</div>
                    <div className="pt-2 border-top row g-0 text-center">
                      <div className="col-4 border-end"><small className="d-block text-muted">CITY</small><span className="text-success small">{addr.customerCity || "N/A"}</span></div>
                      <div className="col-4 border-end"><small className="d-block text-muted">STATE</small><span className="small">{addr.customerState || "N/A"}</span></div>
                      <div className="col-4"><small className="d-block text-muted">PIN</small><span className="text-warning small">{addr.customerZipCode || "N/A"}</span></div>
                    </div>
                  </div>
                  <div className="d-flex flex-column gap-2">
                    <button className="btn btn-sm btn-outline-info border-0" title="Edit address" onClick={(event) => { event.stopPropagation(); openEditModal(addr); }}><Edit size={18} /></button>
                    <button className="btn btn-sm btn-outline-danger border-0" title="Delete address" onClick={(event) => { event.stopPropagation(); handleDelete(addr.patient_CustomerId); }}><Trash2 size={18} /></button>
                  </div>
                </div>
                {selectedIndex === index && (
                  <button className="btn btn-success w-100 mt-3 fw-bold py-2" onClick={(event) => { event.stopPropagation(); handleDeliverHere(addr, index); }}>
                    DELIVER HERE <ChevronRight size={16} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* ADD / EDIT ADDRESS MODAL */}
      {(showAddPopup || showEditPopup) && (
        <div className="modal-overlay d-flex justify-content-center align-items-center p-3" style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.82)", zIndex: 1200 }}>
          <div className="bg-dark p-4 rounded-4 border border-secondary shadow-lg overflow-auto modal-body-custom" style={{ width: "100%", maxWidth: 520, maxHeight: "92vh" }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="text-success fw-bold m-0">{showEditPopup ? "✏️ Edit Address" : "🏠 Add New Address"}</h5>
              <button className="btn btn-sm text-white" onClick={closeAddressModal}><X size={20} /></button>
            </div>

            <div className="row g-3">
              <div className="col-12">
                <label className="small text-light mb-2 d-block fw-semibold">Save Address As:</label>
                <div className="d-flex gap-2">
                  {["Home", "Office", "Other"].map((type) => (
                    <button key={type} type="button" className={`btn btn-sm flex-fill fw-bold ${currentType === type ? "btn-success" : "btn-outline-secondary text-white"}`} onClick={() => handleTypeChange(type)}>
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="col-12">
                <label className="small text-light mb-1">Full Name</label>
                <input className="form-control" value={activeAddress?.fullName || ""} onChange={(e) => updateActiveAddress("fullName", e.target.value)} placeholder="Enter full name" />
              </div>

              <div className="col-md-6">
                <label className="small text-light mb-1">Gender</label>
                <select className="form-control" value={activeAddress?.gender || "selectgender"} onChange={(e) => updateActiveAddress("gender", e.target.value)}>
                  <option value="selectgender">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="col-md-6">
                <label className="small text-light mb-1">Age</label>
                <input type="number" min="1" max="120" className="form-control" value={activeAddress?.age ?? ""} onChange={(e) => updateActiveAddress("age", e.target.value)} placeholder="Age" />
              </div>

              <div className="col-md-6">
                <label className="small text-light mb-1">Email</label>
                <input type="email" className="form-control" value={activeAddress?.email || ""} onChange={(e) => updateActiveAddress("email", e.target.value)} placeholder="Email" />
              </div>

              <div className="col-md-6">
                <label className="small text-light mb-1">Phone Number</label>
                <input type="tel" inputMode="numeric" maxLength={10} className="form-control" value={activeAddress?.phoneNumber || ""} onChange={(e) => updateActiveAddress("phoneNumber", e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="10-digit phone number" />
              </div>

              <div className="col-12">
                <label className="small text-light mb-1">Street Address</label>
                <textarea rows={2} className="form-control" value={activeAddress?.address || ""} onChange={(e) => updateActiveAddress("address", e.target.value)} placeholder="House no, street, landmark" />
              </div>

              <div className="col-md-4">
                <label className="small text-light mb-1">PIN Code</label>
                <input type="text" inputMode="numeric" maxLength={6} className="form-control" value={activeAddress?.customerZipCode || ""} onChange={(e) => updateActiveAddress("customerZipCode", e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="6 digits" />
                {pincodeLoading && <small className="text-info">Checking PIN...</small>}
              </div>

              <div className="col-md-4">
                <label className="small text-light mb-1">City / District</label>
                <input className="form-control" readOnly value={activeAddress?.customerCity || ""} placeholder="Auto-filled" />
              </div>

              <div className="col-md-4">
                <label className="small text-light mb-1">State</label>
                <input className="form-control" readOnly value={activeAddress?.customerState || ""} placeholder="Auto-filled" />
              </div>

              {pincodeMessage && <div className={`col-12 small ${pincodeMessage.includes("verified") && !pincodeMessage.includes("not available") ? "text-success" : "text-warning"}`}>{pincodeMessage}</div>}

              <div className="col-12 mt-3 d-flex gap-2">
                <button className="btn btn-secondary flex-fill" onClick={closeAddressModal} disabled={saving}>Cancel</button>
                <button className="btn btn-success flex-fill fw-bold" onClick={() => handleFinalSave(showEditPopup)} disabled={saving}>
                  {saving ? "Saving..." : "Save Address"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SIDE MENU DASHBOARD MODAL */}
      {activeModal && (
        <div className="modal-overlay d-flex justify-content-center align-items-center p-3" style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.75)", zIndex: 1300 }}>
          <div className="bg-white rounded-4 shadow-lg p-4" style={{ width: "100%", maxWidth: 750, maxHeight: "85vh", overflow: "auto" }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="m-0 text-success fw-bold">{activeModal === "settings" ? "Settings" : `${activeModal} Details`}</h5>
              <button className="btn btn-sm btn-outline-secondary" onClick={closeDashboardModal}><X size={18} /></button>
            </div>
            {activeModal === "settings" ? (
              <p className="text-muted mb-0">Account settings section.</p>
            ) : modalData.length === 0 ? (
              <p className="text-muted mb-0">No records found.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-striped table-sm align-middle">
                  <thead><tr>{Object.keys(modalData[0] || {}).slice(0, 6).map((key) => <th key={key}>{key}</th>)}</tr></thead>
                  <tbody>
                    {modalData.map((row, rowIndex) => (
                      <tr key={rowIndex}>{Object.keys(modalData[0] || {}).slice(0, 6).map((key) => <td key={key}>{String(row[key] ?? "")}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
