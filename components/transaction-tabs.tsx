'use client';
// Adapted from useLayouts Discrete Tabs, MIT. See THIRD_PARTY_NOTICES.md.
// Uses installed accessible tab primitives; fixed labels and brief motion suit money entry.
import {ArrowUpRight,ArrowDownLeft,ArrowLeftRight,RotateCcw} from 'lucide-react';
import {Tabs,TabsList,TabsTrigger} from '@/components/ui/tabs';
const options=[{id:'Expense',icon:ArrowUpRight},{id:'Income',icon:ArrowDownLeft},{id:'Transfer',icon:ArrowLeftRight},{id:'Refund',icon:RotateCcw}];
export function TransactionTabs({value,onChange}:{value:string,onChange:(v:string)=>void}){return <Tabs value={value} onValueChange={onChange}><TabsList className="transaction-tabs discrete-tabs">{options.map(({id,icon:Icon})=><TabsTrigger key={id} value={id}><Icon size={15}/><span>{id}</span></TabsTrigger>)}</TabsList></Tabs>;}
