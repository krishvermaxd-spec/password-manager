import React from 'react'
import { useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Manager = () => {
    const [show, setShow] = useState(false)
    const [form, setForm] = useState({ url: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])
    const [visible, setVisible] = useState({})
    const [editingId, setEditingId] = useState(null)

    useEffect(() => {
        const saved = localStorage.getItem("passwords");
        if (saved) {
            const list = JSON.parse(saved).map((p) => ({ ...p, id: p.id || crypto.randomUUID() }));
            setPasswordArray(list);
        }
    }, [])


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const savePassword = () => {

        const isValid = form.url.trim() && form.username.trim() && form.password.trim();
        if (!isValid) {
            toast.error("Please fill all three fields");
            return;
        }

        let newArray;

        if (editingId) {
            // editing: replace the matching entry
            newArray = passwordArray.map((p) =>
                p.id === editingId ? { ...form, id: editingId } : p
            );
            setEditingId(null);
        } else {
            // adding: put a new entry at the end
            newArray = [...passwordArray, { ...form, id: crypto.randomUUID() }];
        }
        toast.success(editingId ? "Password updated" : "Password saved");
        setPasswordArray(newArray);
        localStorage.setItem("passwords", JSON.stringify(newArray));
        setForm({ url: "", username: "", password: "" });
    }

    const copyText = (text) => {
        navigator.clipboard.writeText(text)
        toast("Copied to clipboard!");
    }

    const toggleVisible = (id) => {
        setVisible({ ...visible, [id]: !visible[id] })
    }

    const editPassword = (item) => {
        setForm({ url: item.url, username: item.username, password: item.password });
        setEditingId(item.id)
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const deletePassword = (id) => {
        if (!window.confirm("Are you sure you want to delete this password")) return;

        const newArray = passwordArray.filter((p) => p.id !== id);
        setPasswordArray(newArray);
        localStorage.setItem("passwords", JSON.stringify(newArray));
        toast("Password deleted");
    }
    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                closeOnClick
                pauseOnHover
                theme="dark"
            />
            <div className='text-black w-full flex flex-col items-center my-3'>
                <h1 className='text-3xl font-bold'>Password manager</h1>
                <h2 className='font-sans'>Every password, one safe place.</h2>
            </div>
            <div className='flex flex-col items-center w-full gap-5 my-10'>
                <input value={form.url} onChange={handleChange} placeholder='Website URL' type="text" name='url' className='text-black border-2 border-purple-100  rounded-2xl w-11/12 max-w-md  p-2 outline-purple-300' />
                <input value={form.username} onChange={handleChange} placeholder='Username' type="text" name='username' className='text-black border-2 border-purple-100  rounded-2xl w-11/12 max-w-md  p-2  outline-purple-300' />
                <div className=' w-full flex justify-center'>
                    <div className='relative w-11/12 max-w-md '>
                        <input value={form.password} onChange={handleChange} placeholder='Password' type={show ? "text" : "password"} name='password' className='text-black border-2 border-purple-100  rounded-2xl w-full p-2  outline-purple-300 pr-10 ' />
                        <span className='absolute right-3 top-3 cursor-pointer' onClick={() => setShow(!show)}><img className='w-4' src={show ? "/hidden.png" : "/show.png"} alt="" /></span>
                    </div>
                </div>

                <button onClick={savePassword} className='bg-purple-300 py-1 px-5 rounded-xl font-bold cursor-pointer'>{editingId ? "Update" : "Add"}</button>
            </div>
            <h1 className='w-11/12 md:w-3/4 mx-auto text-xl font-bold px-2 my-2'>Your passwords</h1>
            {passwordArray.length === 0 ? (
                <div className='w-11/12 md:w-3/4 mx-auto rounded-xl bg-white/30 border border-purple-200 p-8 text-center text-gray-600'>
                    <p className='font-semibold text-gray-800'>No passwords saved yet</p>
                    <p className='text-sm mt-1'>Fill in the form above and press Add to save your first one.</p>
                </div>
            ) : (
                <div className='w-11/12 md:w-3/4 mx-auto rounded-xl overflow-hidden bg-white border border-purple-200'>
                    <table className="table-fixed w-full text-center text-xs md:text-base">
                        <thead className='bg-purple-100 text-purple-800 text-xs uppercase tracking-wide'>
                            <tr>
                                <th className='px-1 md:px-4 py-2 md:py-3 text-[10px] md:text-xs w-[22%] md:w-[20%]'>Website</th>
                                <th className='px-1 md:px-4 py-2 md:py-3 text-[10px] md:text-xs w-[30%] md:w-[32%]'>USERNAME</th>
                                <th className='px-1 md:px-4 py-2 md:py-3 text-[10px] md:text-xs w-[28%] md:w-[26%]'>PASSWORD</th>
                                <th className='px-1 md:px-4 py-2 md:py-3 text-[10px] md:text-xs w-[20%] md:w-[22%]'>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-purple-100">
                            {passwordArray.map((item) => {
                                return <tr key={item.id} className='text-gray-700'>
                                    <td className='px-1 md:px-4 py-2 md:py-3 truncate'><a href={item.url} target='_blank'>{item.url}</a></td>
                                    <td className='px-1 md:px-4 py-2 md:py-3   break-all'>
                                        <div className='flex justify-between items-center gap-1'>
                                            {item.username}
                                            <img className='p-1 md:p-2 w-5 md:w-7 cursor-pointer' src="/copy.png" alt="copy" onClick={() => { copyText(item.username) }} />
                                        </div>
                                    </td>
                                    <td className='px-1 md:px-10 py-2 md:py-3 break-all'>
                                        <div className='flex justify-center md:justify-between items-center md:px-10'>
                                            <span className={visible[item.id] ? "break-all" : "whitespace-nowrap"}>{visible[item.id] ? item.password : "•••••"}</span>
                                            <div className='flex shrink-0'>
                                                <img className='p-1 md:p-2 w-5 md:w-7 cursor-pointer' src="/copy.png" alt="copy" onClick={() => { copyText(item.password) }} />
                                                <img className='p-1 md:p-2 w-5 md:w-7 cursor-pointer' src={visible[item.id] ? "/show.png" : "/hidden.png"} alt="hide" onClick={() => { toggleVisible(item.id) }} />
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className='flex flex-col md:flex-row justify-center items-center gap-1 md:gap-4'>
                                            <button onClick={() => editPassword(item)} className="bg-purple-300 text-purple-950 font-semibold rounded-md md:rounded-lg px-2 py-0.5 md:py-1 text-xs md:text-base cursor-pointer">Edit</button>
                                            <button onClick={() => deletePassword(item.id)} className='border border-violet-300 text-violet-900 font-semibold rounded-md md:rounded-lg px-2 py-0.5 md:py-1 text-xs md:text-base cursor-pointer'>Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            })}

                        </tbody>
                    </table>

                </div>
            )}

        </>

    )
}

export default Manager
