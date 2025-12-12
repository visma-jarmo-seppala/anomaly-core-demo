import React, { useState } from 'react';
import { Home, ChevronDown, Info, Clock, Briefcase, FileText, AlertCircle, AlertTriangle, Edit, Lock, Paperclip, CheckCircle2, Bell } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Bar, ComposedChart } from 'recharts';
import { TopNavBar } from './TopNavBar';

// --- Types & Interfaces ---

interface StatItemProps {
  label: string;
  value?: string | number;
  unit?: string;
  highlight?: boolean;
}
interface AlertItemProps {
  text: string;
  count?: number;
  isError?: boolean;
  isWarning?: boolean;
}
interface NetVisorDashboardProps {
  onNavigateToAnomalies?: () => void;
}

// --- Data & Constants ---

const CHART_DATA = [{
  date: '6. Oct',
  value: -380,
  barValue: 0
}, {
  date: '20. Oct',
  value: -380,
  barValue: 0
}, {
  date: '3. Nov',
  value: -200,
  barValue: 0
}, {
  date: '17. Nov',
  value: -180,
  barValue: 0
}, {
  date: '1. Dec',
  value: -180,
  barValue: 0
}, {
  date: '15. Dec',
  value: -180,
  barValue: 0
}, {
  date: '29. Dec',
  value: -180,
  barValue: 0
},
// Future projection spike for the green bar visual
{
  date: 'May 2025',
  value: -180,
  barValue: 100
}] as any[];

// --- Helper Components ---

const CardHeader = ({
  icon: Icon,
  title,
  action
}: {
  icon?: React.ElementType;
  title: string;
  action?: React.ReactNode;
}) => <div className="flex items-center justify-between border-b border-gray-200 px-4 py-2 bg-white rounded-t-sm">
    <div className="flex items-center gap-2">
      {Icon && <Icon className="w-4 h-4 text-blue-500" />}
      <h3 className="text-sm font-medium text-gray-700">{title}</h3>
    </div>
    {action}
  </div>;
const Card = ({
  children,
  className = ""
}: {
  children: React.ReactNode;
  className?: string;
}) => <div className={`bg-white border border-gray-200 border-t-2 border-t-[#0089d9] shadow-sm mb-4 ${className}`} style={{ borderRadius: '4px' }}>
    {children}
  </div>;
const SectionLink = ({
  children
}: {
  children: React.ReactNode;
}) => <a href="#" className="text-[#0089d9] hover:underline text-sm block mt-3 px-4 pb-3">
    {children}
  </a>;

// --- Main Component ---

// @component: NetVisorDashboard
export const NetVisorDashboard = ({
  onNavigateToAnomalies
}: NetVisorDashboardProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // @return
  return <div className="h-screen flex flex-col bg-[#f5f5f5] font-sans text-gray-800">
      <TopNavBar onNavigateToFlaggedTransactions={onNavigateToAnomalies} />

      {/* --- Main Navigation --- */}
      <nav className="bg-white border-b border-gray-200 px-4 h-12 flex items-center justify-between shadow-sm sticky top-0 z-20">
        <div className="flex items-center h-full overflow-x-auto no-scrollbar gap-6 text-sm text-gray-700 font-medium">
          <a href="#" className="h-full flex items-center border-b-2 border-transparent hover:border-[#0089d9] hover:text-[#0089d9]">
            <Home className="w-4 h-4" />
          </a>
          {['Sales', 'Products', 'Purchases', 'Travel', 'Financials', 'Controller', 'Working hours', 'Salaries', 'Extensions'].map(item => <a key={item} href="#" className="h-full flex items-center border-b-2 border-transparent hover:border-[#0089d9] hover:text-[#0089d9] whitespace-nowrap px-1 transition-colors">
              {item}
            </a>)}
        </div>
        <div className="flex-shrink-0 ml-4">
          <button className="bg-[#0089d9] hover:bg-[#0078c3] text-white px-3 py-1.5 rounded text-sm font-medium flex items-center gap-1 transition-colors">
            Create new <ChevronDown className="w-3 h-3" />
          </button>
        </div>
      </nav>

      {/* --- Breadcrumbs / Toolbar --- */}
      <div className="bg-[#f5f5f5] px-4 py-3 flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <span className="text-[#0089d9] cursor-pointer hover:underline">Netvisor</span>
          <span>»</span>
          <span>Tiedotusnäkymä</span>
        </div>
        <button className="bg-[#0089d9] text-white px-3 py-1 rounded text-xs font-bold hover:bg-[#0078c3] transition-colors">
          Edit view
        </button>
      </div>

      {/* --- Dashboard Content Grid --- */}
      <div className="flex-1 overflow-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 mx-auto">
        
        {/* === Notification Banner - Full Width === */}
        <div className="lg:col-span-12">
          <div className="rounded-lg px-6 py-4 flex items-center justify-between gap-4" style={{
          background: "#feeeed",
          border: "1px solid #ec867e"
        }}>
            <div className="flex items-center gap-4 flex-grow">
              <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center" style={{
              background: "#d32f2f"
            }}>
                <span className="text-white text-2xl font-bold leading-none">!</span>
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900 mb-0.5">Security alert</h3>
                <p className="text-sm">Unusual transaction detected: <b>Amazon.de - €247.50, 12.12.2025 04:42</b></p>
                <p className="text-sm">Please review and verify this transaction.</p>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <button className="text-[#1e5a8e] hover:text-[#164570] px-4 py-2 rounded-lg text-sm font-semibold transition-colors" style={{
              color: "#007bbd",
              display: "none"
            }}>
                Cancel
              </button>
              <button onClick={onNavigateToAnomalies} className="bg-[#0089d9] hover:bg-[#0078c3] text-white px-6 py-2 rounded text-sm font-semibold transition-colors">
                View transaction
              </button>
            </div>
          </div>
        </div>

        {/* === Left Column === */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          
          {/* Exceptions and notes */}
          <Card>
            <CardHeader icon={Info} title="Exceptions and notes" />
            <div className="text-sm">
              {[{
              label: 'Unallocated reference payments',
              count: 98
            }, {
              label: 'Errors of automatic sales invoice sending',
              count: 3
            }, {
              label: 'Unsent earnings payment reports',
              count: 1
            }, {
              label: 'Valid tax card is missing from employee',
              count: 11
            }, {
              label: 'The current fiscal period is the last one',
              count: null
            }].map((item, idx) => <div key={idx} className={`flex justify-between items-center px-4 py-2 ${idx !== 4 ? 'border-b border-gray-100' : ''} hover:bg-gray-50`}>
                  <span className="text-gray-600 truncate pr-2">{item.label}</span>
                  {item.count !== null && <span className="font-medium text-gray-800">{item.count}</span>}
                </div>)}
            </div>
          </Card>

          {/* Own working hours */}
          <Card>
            <CardHeader icon={Clock} title="Own working hours" />
            <div className="px-4 py-4">
              <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-2 mb-2">
                <span className="text-gray-600">Unacknowledged working days</span>
                <span className="font-medium">0 | 0 h</span>
              </div>
              <SectionLink>Go to entry of working hours</SectionLink>
            </div>
          </Card>

          {/* Own travel and cost compensations */}
          <Card>
            <CardHeader icon={Briefcase} title="Own travel and cost compensations" />
            <div className="p-4 grid grid-cols-2 gap-y-6 text-center">
              <div>
                <div className="text-xl text-[#0089d9] font-medium">0,00 €</div>
                <div className="text-[10px] text-gray-500 uppercase font-semibold mt-1">Unfinished 0 pcs.</div>
              </div>
              <div>
                <div className="text-xl text-[#0089d9] font-medium">0,00 €</div>
                <div className="text-[10px] text-gray-500 uppercase font-semibold mt-1">In approval 0 pcs.</div>
              </div>
              <div>
                <div className="text-xl text-[#0089d9] font-medium">0,00 €</div>
                <div className="text-[10px] text-gray-500 uppercase font-semibold mt-1">In payment 0 pcs.</div>
              </div>
              <div>
                <div className="text-xl text-[#0089d9] font-medium">0,00 €</div>
                <div className="text-[10px] text-gray-500 uppercase font-semibold mt-1">Paid within 30 days 0 pcs.</div>
              </div>
            </div>
          </Card>

          {/* Unprocessed eScan data */}
          <Card>
            <CardHeader icon={Paperclip} title="Unprocessed eScan data" />
            <div className="h-40 flex items-center justify-center bg-gray-50">
              <div className="bg-[#42a5f5] rounded-lg p-4 w-16 h-24 flex flex-col items-center justify-center shadow-md">
                <div className="bg-white w-10 h-14 rounded-sm flex items-center justify-center mb-1">
                   <FileText className="text-gray-400 w-6 h-6" />
                </div>
                <div className="w-4 h-1 bg-white/50 rounded-full"></div>
              </div>
            </div>
          </Card>

        </div>

        {/* === Center Column === */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          
          {/* Regulatory notifications */}
          <Card>
            <CardHeader icon={CheckCircle2} title="Certificate for sending regulatory notifications" />
            <div className="p-0">
               <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-red-50/30">
                 <span className="text-sm text-gray-700">Certificate missing</span>
                 <AlertCircle className="w-5 h-5 text-red-600 fill-red-100" />
               </div>
               <SectionLink>Navigate to the support site for further instructions</SectionLink>
            </div>
          </Card>

          {/* Incomes Register */}
          <Card>
            <CardHeader icon={CheckCircle2} title="Incomes Register" />
             <div className="p-0">
               <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-red-50/30">
                 <span className="text-sm text-gray-700">Certificate missing</span>
                 <AlertCircle className="w-5 h-5 text-red-600 fill-red-100" />
               </div>
               <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-orange-50/30">
                 <span className="text-sm text-gray-700">Unsent earnings payment reports 1 pcs.</span>
                 <AlertTriangle className="w-5 h-5 text-orange-500 fill-orange-100" />
               </div>
               <SectionLink>Navigate to the support site for further instructions</SectionLink>
            </div>
          </Card>

          {/* Cash flow forecast */}
          <Card className="flex-grow flex flex-col">
            <CardHeader icon={LineChart} title="Cash flow forecast" />
            <div className="p-4 flex-grow flex flex-col">
              <div className="text-xs text-gray-500 mb-4">Dated 23.04.2025 11:16</div>
              <div className="w-full h-[300px] mt-2 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={CHART_DATA} margin={{
                  top: 20,
                  right: 30,
                  left: 0,
                  bottom: 0
                }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={true} stroke="#e5e7eb" />
                    <XAxis dataKey="date" tick={{
                    fontSize: 12,
                    fill: '#6b7280'
                  }} axisLine={{
                    stroke: '#e5e7eb'
                  }} tickLine={false} />
                    <YAxis orientation="right" tick={{
                    fontSize: 12,
                    fill: '#6b7280'
                  }} axisLine={false} tickLine={false} tickFormatter={value => `${value} t€`} domain={[-400, 100]} ticks={[-400, -300, -200, -100, 0, 100]} />
                    <Tooltip />
                    <ReferenceLine y={0} stroke="#9ca3af" strokeWidth={2} />
                    
                    {/* The yellow forecast line */}
                    <Line type="monotone" dataKey="value" stroke="#fbbf24" strokeWidth={3} dot={false} activeDot={{
                    r: 6
                  }} />
                    
                    {/* The green bar for current/future state */}
                    <Bar dataKey="barValue" barSize={20} fill="#84cc16" />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>
        </div>

        {/* === Right Column === */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          
          <div className="flex justify-end text-xs text-gray-500 mb-[-10px]" style={{
          display: "none"
        }}>Today 11:33</div>

          {/* My note */}
          <Card>
            <CardHeader icon={Paperclip} title="My note" action={<button className="flex items-center gap-1 text-xs border border-gray-300 rounded px-2 py-1 hover:bg-gray-50 text-gray-600">
                  <Edit className="w-3 h-3" /> Edit
                </button>} />
            <div className="p-4 text-sm text-gray-600 leading-relaxed">
              <p>You can make write reminders for yourself in your own personal note. Only you can see the content of the note. ={'>'} Select "Edit" or double-click the text ={'>'} Make the desired changes ={'>'} Save!</p>
            </div>
          </Card>

          {/* Obligations */}
          <Card>
            <CardHeader icon={CheckCircle2} title="Obligations" />
            <div className="bg-white">
              {[{
              label: 'Separate report has not been created',
              date: '5.8.2025',
              overdue: '114 days late',
              hasBell: true
            }, {
              label: 'Tax report (VAT)',
              date: '12.8.2025',
              overdue: '107 days late',
              hasBell: true
            }, {
              label: 'EU summary notification 10/2025',
              date: '20.11.2025',
              overdue: '7 days late',
              hasBell: true
            }].map((item, idx) => <div key={idx} className="flex justify-between items-start px-4 py-3 border-b border-gray-100 hover:bg-gray-50">
                   <span className="text-sm text-gray-700 pt-1">{item.label}</span>
                   <div className="flex items-start gap-2 text-right min-w-[100px] justify-end">
                     <div className="flex flex-col items-end">
                       <span className="text-sm font-medium text-gray-800">{item.date}</span>
                       <span className="text-xs text-gray-500">{item.overdue}</span>
                     </div>
                     {item.hasBell && <Bell className="w-4 h-4 text-red-600 mt-1 fill-red-600" />}
                   </div>
                </div>)}
              <SectionLink>Go to self-assessed taxes</SectionLink>
            </div>
          </Card>

          {/* Lockings */}
          <Card>
            <CardHeader icon={Lock} title="Lockings" />
            <div className="px-4 py-3 border-b border-gray-100 flex justify-between items-center hover:bg-gray-50">
              <span className="text-sm text-gray-700">VAT</span>
              <div className="text-right">
                <div className="text-sm font-medium text-gray-800">31.5.2025</div>
                <div className="text-xs text-gray-500">Until May 2025</div>
              </div>
            </div>
          </Card>

        </div>

      </div>
    </div>;
};