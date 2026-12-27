"use client";
import {useState} from "react";
export default function CopyEmail(){const [status,setStatus]=useState("");return <><button type="button" onClick={async()=>{try{await navigator.clipboard.writeText("dharshit1909@gmail.com");setStatus("Email copied");}catch{setStatus("Copy unavailable; select the email address instead.");}}}>Copy email</button><span role="status">{status}</span></>;}
