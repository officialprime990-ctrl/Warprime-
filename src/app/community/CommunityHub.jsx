"use client";
import {useEffect,useMemo,useState} from "react";
import {createClient} from "@supabase/supabase-js";
const supabase=createClient("https://hkgpicroicfhlvrisroj.supabase.co","sb_publishable_x4zxO3WfEgmg7xTcVf1q1Q_xkgz8ckR");
const QUESTIONS=[
 {topic:"Creative AI",q:"What useful task should AI make easier for ordinary people this year?",hint:"Name the person who needs help, the problem, and one practical solution."},
 {topic:"Story Lab",q:"What makes a story character feel real: their choices, their mistakes, or the way they treat others?",hint:"Share an example or sketch a character who proves your point."},
 {topic:"Business ideas",q:"Which everyday problem in your community could become a small, sustainable business?",hint:"Think about who has the problem and how you could test demand cheaply."},
 {topic:"AI and learning",q:"What skill should people learn alongside AI so they remain useful and independent?",hint:"Explain how a beginner could practise it this week."},
 {topic:"Film making",q:"If you had one location and two actors, what film could you make that people would remember?",hint:"Give us the hook, conflict and ending you would aim for."},
 {topic:"Creative AI",q:"What app do people need but rarely find when they search online?",hint:"Describe the search, the missing answer and the smallest useful version."},
 {topic:"Community",q:"How can talented people without money or formal training get their first real opportunity?",hint:"Suggest a fair way to p¶»§q«^