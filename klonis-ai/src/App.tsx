import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import Papa from 'papaparse';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  Bot, 
  Phone, 
  PhoneCall, 
  Users, 
  Calendar, 
  TrendingUp, 
  Zap, 
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  User,
  Upload,
  Headphones,
  Target,
  Globe,
  Sparkles,
  BrainCircuit,
  Mic,
  Eye,
  Filter,
  Download,
  MoreHorizontal,
  Star,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Edit,
  Trash2,
  ChevronDown,
  RefreshCw,
  FileSpreadsheet,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Info,
  X,
  Play,
  Pause,
  Square,
  Volume2,
  VolumeX,
  MicIcon,
  MicOff,
  PhoneOff,
  Timer,
  Users2,
  MessageSquare,
  Activity,
  Waves,
  PauseCircle,
  PlayCircle
} from "lucide-react";

type Industry = 'mortgage' | 'realestate' | 'insurance' | 'auto';

const industryConfig = {
  mortgage: {
    name: 'Mortgage Brokers',
    terminology: {
      leads: 'Applications',
      qualification: 'Pre-Qualifying',
      appointment: 'Loan Consultations'
    },
    fields: ['Loan Amount', 'DTI Ratio', 'Credit Score', 'Property Type'],
    color: 'from-green-500 to-emerald-600'
  },
  realestate: {
    name: 'Real Estate Agents', 
    terminology: {
      leads: 'Prospects',
      qualification: 'Buyer Qualification',
      appointment: 'Showing Appointments'
    },
    fields: ['Budget Range', 'Property Type', 'Location', 'Timeline'],
    color: 'from-blue-500 to-cyan-600'
  },
  insurance: {
    name: 'Insurance Agents',
    terminology: {
      leads: 'Prospects',
      qualification: 'Risk Assessment', 
      appointment: 'Policy Consultations'
    },
    fields: ['Coverage Type', 'Risk Level', 'Premium Range', 'Health Status'],
    color: 'from-orange-500 to-amber-600'
  },
  auto: {
    name: 'Auto Dealerships',
    terminology: {
      leads: 'Prospects',
      qualification: 'Vehicle Matching',
      appointment: 'Test Drive Appointments'
    },
    fields: ['Vehicle Type', 'Budget Range', 'Trade-in Value', 'Financing'],
    color: 'from-purple-500 to-violet-600'
  }
};

export default function KlonisAI() {
  const [selectedIndustry, setSelectedIndustry] = useState<Industry>('mortgage');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  const config = industryConfig[selectedIndustry];
  
  const mockMetrics = {
    totalLeads: 1247,
    pendingLeads: 89,
    callingQueue: 23,
    calledToday: 156,
    appointments: 12,
    failedCalls: 7,
    conversionRate: 8.4,
    aiScore: 94.2
  };
  
  // Mock analytics data
  const callVolumeData = [
    { date: 'Mon', calls: 45, conversions: 4 },
    { date: 'Tue', calls: 52, conversions: 6 },
    { date: 'Wed', calls: 38, conversions: 3 },
    { date: 'Thu', calls: 61, conversions: 8 },
    { date: 'Fri', calls: 48, conversions: 5 },
    { date: 'Sat', calls: 29, conversions: 2 },
    { date: 'Sun', calls: 18, conversions: 1 }
  ];
  
  const leadSourceData = [
    { name: 'Facebook Ads', value: 435, color: '#3b82f6' },
    { name: 'Google Ads', value: 310, color: '#8b5cf6' },
    { name: 'Website', value: 245, color: '#10b981' },
    { name: 'Referrals', value: 180, color: '#f59e0b' },
    { name: 'Cold Outreach', value: 77, color: '#ef4444' }
  ];
  
  const performanceData = [
    { metric: 'Call Answer Rate', value: 67, target: 70, status: 'below' },
    { metric: 'Conversion Rate', value: 8.4, target: 8.0, status: 'above' },
    { metric: 'Avg Call Duration', value: 4.2, target: 5.0, status: 'below' },
    { metric: 'Follow-up Rate', value: 89, target: 85, status: 'above' }
  ];
  
  const aiInsights = [
    {
      category: 'Call Timing',
      insight: 'Peak performance detected between 2-4 PM on weekdays',
      impact: '+23% higher answer rates',
      confidence: 94,
      action: 'Adjust dialing schedule'
    },
    {
      category: 'Lead Quality',
      insight: 'Facebook leads from mobile users convert 45% better',
      impact: 'Potential +34 appointments/month',
      confidence: 87,
      action: 'Optimize mobile campaigns'
    },
    {
      category: 'Script Performance',
      insight: 'Opening with industry-specific questions increases engagement by 31%',
      impact: '+2.1% conversion rate',
      confidence: 92,
      action: 'Update call scripts'
    }
  ];
  
  const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];
  
  // Mock leads data
  const mockLeads = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah@email.com',
      phone: '(555) 123-4567',
      source: 'Facebook Ads',
      aiScore: 94,
      status: 'New',
      industry: selectedIndustry,
      lastCalled: null,
      notes: 'Interested in refinancing current home',
      location: 'Austin, TX',
      value: '$450K',
      created: '2024-08-25'
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'mchen@email.com',
      phone: '(555) 987-6543',
      source: 'Google Ads',
      aiScore: 87,
      status: 'Contacted',
      industry: selectedIndustry,
      lastCalled: '2024-08-26',
      notes: 'Callback scheduled for Tuesday 2PM',
      location: 'San Diego, CA',
      value: '$680K',
      created: '2024-08-24'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      email: 'emily.r@email.com',
      phone: '(555) 456-7890',
      source: 'Website',
      aiScore: 76,
      status: 'Appointment',
      industry: selectedIndustry,
      lastCalled: '2024-08-27',
      notes: 'Meeting set for Thursday 10AM',
      location: 'Miami, FL',
      value: '$320K',
      created: '2024-08-23'
    },
    {
      id: 4,
      name: 'David Park',
      email: 'dpark@email.com',
      phone: '(555) 234-5678',
      source: 'Referral',
      aiScore: 92,
      status: 'Follow-up',
      industry: selectedIndustry,
      lastCalled: '2024-08-25',
      notes: 'Very interested, needs documentation',
      location: 'Seattle, WA',
      value: '$590K',
      created: '2024-08-22'
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      email: 'lisa.t@email.com',
      phone: '(555) 345-6789',
      source: 'Cold Outreach',
      aiScore: 69,
      status: 'Not Interested',
      industry: selectedIndustry,
      lastCalled: '2024-08-26',
      notes: 'Not in market currently',
      location: 'Denver, CO',
      value: '$410K',
      created: '2024-08-21'
    }
  ];
  
  const [selectedLeads, setSelectedLeads] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // CSV Upload state
  const [csvData, setCsvData] = useState<any[]>([]);
  const [csvColumns, setCsvColumns] = useState<string[]>([]);
  const [columnMapping, setColumnMapping] = useState<{[key: string]: string}>({});
  const [uploadStep, setUploadStep] = useState<'upload' | 'mapping' | 'preview' | 'complete'>('upload');
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  
  // Calling system state
  const [isCallActive, setIsCallActive] = useState(false);
  const [currentCall, setCurrentCall] = useState<any>(null);
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [callQueue, setCallQueue] = useState(mockLeads.filter(l => l.status === 'New').slice(0, 5));
  const [callHistory, setCallHistory] = useState([
    { id: 1, name: 'John Smith', phone: '(555) 123-4567', duration: '4:32', outcome: 'Appointment Set', time: '10:30 AM', date: 'Today' },
    { id: 2, name: 'Mary Johnson', phone: '(555) 987-6543', duration: '2:15', outcome: 'Not Interested', time: '9:45 AM', date: 'Today' },
    { id: 3, name: 'David Wilson', phone: '(555) 456-7890', duration: '6:48', outcome: 'Follow-up Scheduled', time: '9:15 AM', date: 'Today' },
    { id: 4, name: 'Sarah Davis', phone: '(555) 321-9876', duration: '1:23', outcome: 'No Answer', time: '8:50 AM', date: 'Yesterday' }
  ]);
  
  // Live coaching state
  const [coachingActive, setCoachingActive] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [sentimentScore, setSentimentScore] = useState(0.7);
  const [coachingSuggestions, setCoachingSuggestions] = useState([
    { id: 1, type: 'opening', text: 'Ask about their timeline to create urgency', confidence: 0.92, used: false },
    { id: 2, type: 'objection', text: 'Address price concerns with value proposition', confidence: 0.88, used: false },
    { id: 3, type: 'closing', text: 'Use alternative close - offer two appointment times', confidence: 0.95, used: false }
  ]);
  const [activeCalls, setActiveCalls] = useState([
    { id: 1, agent: 'John Doe', lead: 'Sarah Johnson', duration: '02:34', status: 'In Progress', sentiment: 0.8, score: 87 },
    { id: 2, agent: 'Jane Smith', lead: 'Michael Chen', duration: '01:12', status: 'Qualifying', sentiment: 0.6, score: 92 },
    { id: 3, agent: 'Mike Wilson', lead: 'Emily Rodriguez', duration: '04:56', status: 'Closing', sentiment: 0.9, score: 78 }
  ]);
  
  // Integrations state
  const [integrations] = useState([
    { 
      id: 1, 
      name: 'Facebook Lead Ads', 
      type: 'Social Media', 
      status: 'Connected', 
      health: 98, 
      leadsToday: 23, 
      lastSync: '2 minutes ago',
      icon: '📘',
      description: 'Automatically import leads from Facebook advertising campaigns'
    },
    { 
      id: 2, 
      name: 'Google Ads', 
      type: 'Social Media', 
      status: 'Connected', 
      health: 95, 
      leadsToday: 18, 
      lastSync: '5 minutes ago',
      icon: '🔍',
      description: 'Capture leads from Google advertising and search campaigns'
    },
    { 
      id: 3, 
      name: 'Salesforce CRM', 
      type: 'CRM', 
      status: 'Connected', 
      health: 92, 
      leadsToday: 45, 
      lastSync: '1 minute ago',
      icon: '☁️',
      description: 'Two-way sync with Salesforce for complete lead lifecycle management'
    },
    { 
      id: 4, 
      name: 'HubSpot', 
      type: 'CRM', 
      status: 'Error', 
      health: 0, 
      leadsToday: 0, 
      lastSync: '2 hours ago',
      icon: '🧡',
      description: 'Sync contacts, deals, and pipeline data with HubSpot'
    },
    { 
      id: 5, 
      name: 'Instagram Ads', 
      type: 'Social Media', 
      status: 'Pending', 
      health: 0, 
      leadsToday: 0, 
      lastSync: 'Never',
      icon: '📷',
      description: 'Import leads from Instagram advertising campaigns'
    },
    { 
      id: 6, 
      name: 'TikTok Ads', 
      type: 'Social Media', 
      status: 'Disabled', 
      health: 0, 
      leadsToday: 0, 
      lastSync: '1 day ago',
      icon: '🎵',
      description: 'Capture leads from TikTok advertising platform'
    },
    { 
      id: 7, 
      name: 'DriveCentric', 
      type: 'CRM', 
      status: 'Connected', 
      health: 89, 
      leadsToday: 12, 
      lastSync: '3 minutes ago',
      icon: '🚗',
      description: 'Automotive CRM integration for dealership lead management'
    }
  ]);
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'New': return 'bg-blue-500/20 text-blue-400';
      case 'Contacted': return 'bg-yellow-500/20 text-yellow-400';
      case 'Appointment': return 'bg-green-500/20 text-green-400';
      case 'Follow-up': return 'bg-purple-500/20 text-purple-400';
      case 'Not Interested': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };
  
  const getAIScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-400';
    if (score >= 70) return 'text-yellow-400';
    return 'text-red-400';
  };
  
  const filteredLeads = mockLeads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         lead.phone.includes(searchQuery);
    const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
  
  // CSV Upload functionality
  const standardFields = {
    name: ['name', 'full_name', 'fullname', 'first_name', 'last_name', 'client_name', 'customer_name'],
    email: ['email', 'email_address', 'e_mail', 'mail'],
    phone: ['phone', 'phone_number', 'mobile', 'cell', 'telephone', 'contact_number'],
    company: ['company', 'business', 'organization', 'firm'],
    location: ['location', 'address', 'city', 'state', 'zip', 'zipcode'],
    notes: ['notes', 'comments', 'description', 'details', 'remarks'],
    source: ['source', 'lead_source', 'campaign', 'channel', 'origin']
  };
  
  const aiDetectColumn = (columnName: string): string => {
    const lowerName = columnName.toLowerCase().replace(/[^a-z0-9]/g, '_');
    
    for (const [field, patterns] of Object.entries(standardFields)) {
      if (patterns.some(pattern => lowerName.includes(pattern))) {
        return field;
      }
    }
    
    // Industry-specific mappings
    if (selectedIndustry === 'mortgage') {
      if (lowerName.includes('loan') || lowerName.includes('amount')) return 'loan_amount';
      if (lowerName.includes('credit') || lowerName.includes('score')) return 'credit_score';
      if (lowerName.includes('property') || lowerName.includes('home')) return 'property_type';
    } else if (selectedIndustry === 'realestate') {
      if (lowerName.includes('budget') || lowerName.includes('price')) return 'budget';
      if (lowerName.includes('property') || lowerName.includes('type')) return 'property_type';
      if (lowerName.includes('timeline') || lowerName.includes('urgency')) return 'timeline';
    }
    
    return 'custom';
  };
  
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      Papa.parse(file, {
        complete: (results) => {
          if (results.data && results.data.length > 0) {
            const headers = Object.keys(results.data[0] as any);
            setCsvColumns(headers);
            setCsvData(results.data as any[]);
            
            // AI-powered column mapping
            const autoMapping: {[key: string]: string} = {};
            headers.forEach(header => {
              const detected = aiDetectColumn(header);
              autoMapping[header] = detected;
            });
            setColumnMapping(autoMapping);
            
            setUploadStep('mapping');
          }
        },
        header: true,
        skipEmptyLines: true
      });
    }
  }, [selectedIndustry]);
  
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.ms-excel': ['.xlsx'],
      'text/plain': ['.txt']
    },
    multiple: false
  });
  
  const resetUpload = () => {
    setCsvData([]);
    setCsvColumns([]);
    setColumnMapping({});
    setUploadStep('upload');
  };
  
  const processImport = () => {
    // Here would be the actual import logic
    console.log('Processing import with mapping:', columnMapping);
    console.log('Data:', csvData);
    setUploadStep('complete');
    
    // Simulate processing time
    setTimeout(() => {
      setUploadDialogOpen(false);
      resetUpload();
    }, 2000);
  };
  
  // Calling system functions
  const startCall = (lead: any) => {
    setCurrentCall(lead);
    setIsCallActive(true);
    setCallDuration(0);
    setIsRecording(true);
    
    // Simulate call timer
    const timer = setInterval(() => {
      setCallDuration(prev => prev + 1);
    }, 1000);
    
    // Store timer reference (in real app would be managed properly)
    (window as any).callTimer = timer;
  };
  
  const endCall = (outcome: string) => {
    if ((window as any).callTimer) {
      clearInterval((window as any).callTimer);
    }
    
    // Add to call history
    const newHistoryItem = {
      id: Date.now(),
      name: currentCall?.name || 'Unknown',
      phone: currentCall?.phone || 'Unknown',
      duration: formatDuration(callDuration),
      outcome,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      date: 'Today'
    };
    
    setCallHistory(prev => [newHistoryItem, ...prev]);
    
    // Reset call state
    setIsCallActive(false);
    setCurrentCall(null);
    setCallDuration(0);
    setIsRecording(false);
    setIsMuted(false);
    
    // Remove from call queue
    if (currentCall) {
      setCallQueue(prev => prev.filter(lead => lead.id !== currentCall.id));
    }
  };
  
  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  // Live coaching functions
  const startCoaching = () => {
    setCoachingActive(true);
    // Simulate live transcript updates
    const transcriptTexts = [
      "Agent: Hi Sarah, this is John calling about your recent inquiry...",
      "Lead: Oh yes, I was looking at some options but I'm still researching.",
      "Agent: That's great that you're being thorough. What specific areas are you researching?",
      "Lead: Well, I'm comparing rates and trying to understand the process.",
      "Agent: I completely understand. Rate comparison is smart..."
    ];
    
    let index = 0;
    const transcriptInterval = setInterval(() => {
      if (index < transcriptTexts.length) {
        setLiveTranscript(prev => prev + '\n' + transcriptTexts[index]);
        setSentimentScore(0.6 + Math.random() * 0.3); // Simulate sentiment changes
        index++;
      } else {
        clearInterval(transcriptInterval);
      }
    }, 3000);
  };
  
  const stopCoaching = () => {
    setCoachingActive(false);
    setLiveTranscript('');
    setSentimentScore(0.7);
  };
  
  const useSuggestion = (suggestionId: number) => {
    setCoachingSuggestions(prev => 
      prev.map(s => s.id === suggestionId ? {...s, used: true} : s)
    );
  };
  
  const getSentimentColor = (score: number) => {
    if (score >= 0.7) return 'text-green-400';
    if (score >= 0.4) return 'text-yellow-400';
    return 'text-red-400';
  };
  
  const getSentimentBg = (score: number) => {
    if (score >= 0.7) return 'bg-green-500/20';
    if (score >= 0.4) return 'bg-yellow-500/20';
    return 'bg-red-500/20';
  };
  
  // Integration functions
  const getIntegrationStatusColor = (status: string) => {
    switch (status) {
      case 'Connected': return 'bg-green-500/20 text-green-400';
      case 'Error': return 'bg-red-500/20 text-red-400';
      case 'Pending': return 'bg-yellow-500/20 text-yellow-400';
      case 'Disabled': return 'bg-gray-500/20 text-gray-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };
  
  const getHealthColor = (health: number) => {
    if (health >= 90) return 'text-green-400';
    if (health >= 70) return 'text-yellow-400';
    return 'text-red-400';
  };
  
  const connectedIntegrations = integrations.filter(i => i.status === 'Connected');
  const totalLeadsToday = integrations.reduce((sum, i) => sum + i.leadsToday, 0);
  
  // Appointment system state
  const [appointments] = useState([
    {
      id: 1,
      leadName: 'Sarah Johnson',
      leadEmail: 'sarah@email.com',
      leadPhone: '(555) 123-4567',
      type: config.terminology.appointment,
      date: '2024-08-28',
      time: '10:00 AM',
      duration: 30,
      status: 'Confirmed',
      aiScore: 94,
      notes: 'Interested in refinancing - bring rate comparison',
      location: 'Virtual Meeting',
      reminders: { email: true, sms: true, call: false }
    },
    {
      id: 2,
      leadName: 'Michael Chen',
      leadEmail: 'mchen@email.com', 
      leadPhone: '(555) 987-6543',
      type: config.terminology.appointment,
      date: '2024-08-28',
      time: '2:00 PM',
      duration: 45,
      status: 'Pending',
      aiScore: 87,
      notes: 'Follow-up on previous inquiry',
      location: 'Office Meeting',
      reminders: { email: true, sms: false, call: true }
    },
    {
      id: 3,
      leadName: 'Emily Rodriguez',
      leadEmail: 'emily.r@email.com',
      leadPhone: '(555) 456-7890',
      type: config.terminology.appointment,
      date: '2024-08-29',
      time: '11:30 AM',
      duration: 60,
      status: 'Confirmed',
      aiScore: 76,
      notes: 'First-time buyer consultation',
      location: 'Virtual Meeting',
      reminders: { email: true, sms: true, call: false }
    }
  ]);
  
  const [selectedDate, setSelectedDate] = useState('2024-08-28');
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/70">
                <Bot className="h-4 w-4 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <h1 className="font-serif text-lg font-bold leading-none tracking-tight">
                  Klonis AI
                </h1>
                <p className="text-xs text-muted-foreground leading-none">
                  AI-Powered Lead Management
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Select value={selectedIndustry} onValueChange={(value) => setSelectedIndustry(value as Industry)}>
              <SelectTrigger className="w-48 bg-card/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(industryConfig).map(([key, industry]) => (
                  <SelectItem key={key} value={key}>
                    {industry.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-4 w-4" />
                <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-[8px] font-bold text-primary-foreground">3</span>
                </div>
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <User className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-40 w-64 transform bg-sidebar border-r border-sidebar-border transition-transform duration-200 ease-in-out md:relative md:translate-x-0`}>
          <div className="flex h-full flex-col">
            <div className="flex-1 overflow-auto p-4 pt-20 md:pt-4">
              <nav className="space-y-2">
                <Button 
                  variant={activeTab === 'dashboard' ? 'secondary' : 'ghost'} 
                  className="w-full justify-start"
                  onClick={() => setActiveTab('dashboard')}
                >
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Dashboard
                </Button>
                <Button 
                  variant={activeTab === 'leads' ? 'secondary' : 'ghost'} 
                  className="w-full justify-start"
                  onClick={() => setActiveTab('leads')}
                >
                  <Users className="mr-2 h-4 w-4" />
                  {config.terminology.leads}
                </Button>
                <Button 
                  variant={activeTab === 'calling' ? 'secondary' : 'ghost'} 
                  className="w-full justify-start"
                  onClick={() => setActiveTab('calling')}
                >
                  <PhoneCall className="mr-2 h-4 w-4" />
                  AI Calling
                </Button>
                <Button 
                  variant={activeTab === 'coaching' ? 'secondary' : 'ghost'} 
                  className="w-full justify-start"
                  onClick={() => setActiveTab('coaching')}
                >
                  <Headphones className="mr-2 h-4 w-4" />
                  Live Coaching
                </Button>
                <Button 
                  variant={activeTab === 'appointments' ? 'secondary' : 'ghost'} 
                  className="w-full justify-start"
                  onClick={() => setActiveTab('appointments')}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  {config.terminology.appointment}
                </Button>
                <Button 
                  variant={activeTab === 'integrations' ? 'secondary' : 'ghost'} 
                  className="w-full justify-start"
                  onClick={() => setActiveTab('integrations')}
                >
                  <Globe className="mr-2 h-4 w-4" />
                  Integrations
                </Button>
                <Button 
                  variant={activeTab === 'analytics' ? 'secondary' : 'ghost'} 
                  className="w-full justify-start"
                  onClick={() => setActiveTab('analytics')}
                >
                  <TrendingUp className="mr-2 h-4 w-4" />
                  AI Analytics
                </Button>
              </nav>
            </div>
            
            {/* AI Status Indicator */}
            <div className="p-4 border-t border-sidebar-border">
              <div className="rounded-lg bg-primary/10 p-3">
                <div className="flex items-center gap-2 mb-2">
                  <BrainCircuit className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">AI Status</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">System Health</span>
                  <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                    Active
                  </Badge>
                </div>
                <Progress value={mockMetrics.aiScore} className="mt-2 h-1" />
                <span className="text-xs text-muted-foreground mt-1 block">AI Score: {mockMetrics.aiScore}%</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Welcome Section */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold font-serif tracking-tight">
                    Welcome to{' '}
                    <span className={`bg-gradient-to-r ${config.color} bg-clip-text text-transparent`}>
                      {config.name}
                    </span>
                  </h2>
                  <p className="text-muted-foreground mt-1">
                    AI-powered lead management and call coaching platform
                  </p>
                </div>
                <div className="flex gap-2">
                  <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-primary to-primary/80">
                        <Upload className="mr-2 h-4 w-4" />
                        Upload {config.terminology.leads}
                      </Button>
                    </DialogTrigger>
                  </Dialog>
                  <Button variant="outline">
                    <Phone className="mr-2 h-4 w-4" />
                    Start Calling
                  </Button>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-gradient-to-br from-card to-card/50">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total {config.terminology.leads}</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mockMetrics.totalLeads.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-400">+12.5%</span> from last month
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="bg-gradient-to-br from-card to-card/50">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Calling Queue</CardTitle>
                    <PhoneCall className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mockMetrics.callingQueue}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-blue-400">AI Optimized</span> sequence
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="bg-gradient-to-br from-card to-card/50">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{config.terminology.appointment}</CardTitle>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mockMetrics.appointments}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-purple-400">3 today</span>, 9 this week
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="bg-gradient-to-br from-card to-card/50">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mockMetrics.conversionRate}%</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-400">+2.1%</span> with AI coaching
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* AI Insights Section */}
              <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <CardTitle>AI-Generated Insights</CardTitle>
                  </div>
                  <CardDescription>
                    Real-time intelligence powered by machine learning algorithms
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Target className="h-4 w-4 text-green-400" />
                        <span className="font-medium">Best Call Time</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Tuesday 2-4 PM shows 23% higher pickup rates for {config.name.toLowerCase()}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <BrainCircuit className="h-4 w-4 text-blue-400" />
                        <span className="font-medium">Lead Quality</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        AI scored leads from Facebook ads are converting 34% better this week
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Mic className="h-4 w-4 text-purple-400" />
                        <span className="font-medium">Voice Coaching</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Agents using AI suggestions are closing 28% more {config.terminology.appointment.toLowerCase()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>
                    Common tasks optimized by AI for maximum efficiency
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                    <Button variant="outline" className="h-16 flex-col gap-2">
                      <Upload className="h-4 w-4" />
                      <span className="text-sm">Import CSV</span>
                    </Button>
                    <Button variant="outline" className="h-16 flex-col gap-2">
                      <PhoneCall className="h-4 w-4" />
                      <span className="text-sm">Start Dialing</span>
                    </Button>
                    <Button variant="outline" className="h-16 flex-col gap-2">
                      <Eye className="h-4 w-4" />
                      <span className="text-sm">Monitor Calls</span>
                    </Button>
                    <Button variant="outline" className="h-16 flex-col gap-2">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">Schedule Meeting</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              {/* Analytics Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold font-serif tracking-tight">
                    AI Analytics Dashboard
                  </h2>
                  <p className="text-muted-foreground mt-1">
                    Advanced insights powered by machine learning algorithms
                  </p>
                </div>
                <div className="flex gap-2">
                  <Select defaultValue="7days">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7days">Last 7 days</SelectItem>
                      <SelectItem value="30days">Last 30 days</SelectItem>
                      <SelectItem value="90days">Last 90 days</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    Export Report
                  </Button>
                </div>
              </div>

              {/* Performance Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {performanceData.map((item, index) => (
                  <Card key={index} className="bg-gradient-to-br from-card to-card/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">{item.metric}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold">
                          {item.metric.includes('Rate') ? `${item.value}%` : 
                           item.metric.includes('Duration') ? `${item.value}m` : `${item.value}%`}
                        </div>
                        <Badge 
                          variant={item.status === 'above' ? 'secondary' : 'destructive'}
                          className={item.status === 'above' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}
                        >
                          {item.status === 'above' ? '↗' : '↘'} Target: {item.target}
                        </Badge>
                      </div>
                      <Progress 
                        value={(item.value / item.target) * 100} 
                        className="mt-2 h-2" 
                      />
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Call Volume Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle>Daily Call Volume & Conversions</CardTitle>
                    <CardDescription>
                      Call activity and conversion trends over the past week
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={callVolumeData}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis dataKey="date" className="text-muted-foreground" />
                        <YAxis className="text-muted-foreground" />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--card))', 
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }} 
                        />
                        <Line 
                          type="monotone" 
                          dataKey="calls" 
                          stroke="hsl(var(--primary))" 
                          strokeWidth={2} 
                          name="Total Calls"
                        />
                        <Line 
                          type="monotone" 
                          dataKey="conversions" 
                          stroke="hsl(var(--chart-2))" 
                          strokeWidth={2} 
                          name="Conversions"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Lead Sources */}
                <Card>
                  <CardHeader>
                    <CardTitle>Lead Sources Distribution</CardTitle>
                    <CardDescription>
                      Where your highest quality leads are coming from
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={leadSourceData}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                        >
                          {leadSourceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* AI Insights */}
              <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <BrainCircuit className="h-5 w-5 text-primary" />
                    <CardTitle>AI-Powered Insights & Recommendations</CardTitle>
                  </div>
                  <CardDescription>
                    Machine learning analysis of your sales performance
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {aiInsights.map((insight, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-background/50 border border-border/50">
                        <div className="flex-shrink-0">
                          <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between">
                            <Badge variant="secondary" className="text-xs">
                              {insight.category}
                            </Badge>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <BrainCircuit className="h-3 w-3" />
                              {insight.confidence}% confidence
                            </div>
                          </div>
                          <h4 className="font-medium">{insight.insight}</h4>
                          <p className="text-sm text-green-400">{insight.impact}</p>
                          <Button size="sm" variant="outline" className="mt-2">
                            {insight.action}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Performance Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Call Outcomes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Appointments Set</span>
                        <span className="font-medium">12 (8.4%)</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Follow-up Scheduled</span>
                        <span className="font-medium">34 (23.8%)</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Not Interested</span>
                        <span className="font-medium">67 (46.9%)</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">No Answer</span>
                        <span className="font-medium">30 (21.0%)</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>AI Coaching Impact</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Calls with AI Coaching</span>
                        <span className="font-medium text-green-400">89 (62%)</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Conversion Rate Boost</span>
                        <span className="font-medium text-green-400">+28%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Avg Call Duration</span>
                        <span className="font-medium">+1.3 minutes</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Script Adherence</span>
                        <span className="font-medium text-green-400">94%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Predictive Analytics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">This Month Forecast</span>
                        <span className="font-medium">47 appointments</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Revenue Projection</span>
                        <span className="font-medium text-green-400">$185K</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Top Lead Score</span>
                        <span className="font-medium">96.2/100</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">AI Optimization</span>
                        <span className="font-medium text-green-400">+12% potential</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === 'leads' && (
            <div className="space-y-6">
              {/* Leads Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold font-serif tracking-tight">
                    {config.terminology.leads} Management
                  </h2>
                  <p className="text-muted-foreground mt-1">
                    AI-powered lead scoring and intelligent management
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                  <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-primary to-primary/80">
                        <Upload className="mr-2 h-4 w-4" />
                        Import CSV
                      </Button>
                    </DialogTrigger>
                  </Dialog>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-gradient-to-br from-card to-card/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Total {config.terminology.leads}</p>
                        <p className="text-2xl font-bold">{mockLeads.length}</p>
                      </div>
                      <Users className="h-8 w-8 text-primary" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-card to-card/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">High Score (90+)</p>
                        <p className="text-2xl font-bold text-green-400">{mockLeads.filter(l => l.aiScore >= 90).length}</p>
                      </div>
                      <Star className="h-8 w-8 text-yellow-400" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-card to-card/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Need Follow-up</p>
                        <p className="text-2xl font-bold text-yellow-400">{mockLeads.filter(l => l.status === 'Follow-up').length}</p>
                      </div>
                      <Clock className="h-8 w-8 text-yellow-400" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-card to-card/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Appointments</p>
                        <p className="text-2xl font-bold text-green-400">{mockLeads.filter(l => l.status === 'Appointment').length}</p>
                      </div>
                      <CheckCircle className="h-8 w-8 text-green-400" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Filters and Search */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex flex-col md:flex-row gap-4 items-center">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search leads by name, email, or phone..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <div className="flex gap-2 items-center">
                      <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-40">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="All">All Status</SelectItem>
                          <SelectItem value="New">New</SelectItem>
                          <SelectItem value="Contacted">Contacted</SelectItem>
                          <SelectItem value="Appointment">Appointment</SelectItem>
                          <SelectItem value="Follow-up">Follow-up</SelectItem>
                          <SelectItem value="Not Interested">Not Interested</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="outline" size="icon">
                        <Filter className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="icon">
                        <RefreshCw className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Bulk Actions */}
              {selectedLeads.length > 0 && (
                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="bg-primary/20 text-primary">
                          {selectedLeads.length} selected
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          Bulk actions available
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <PhoneCall className="mr-2 h-3 w-3" />
                          Call Selected
                        </Button>
                        <Button size="sm" variant="outline">
                          <Mail className="mr-2 h-3 w-3" />
                          Send Email
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="mr-2 h-3 w-3" />
                          Update Status
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Leads Table */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Smart {config.terminology.leads} Table</CardTitle>
                      <CardDescription>
                        {filteredLeads.length} of {mockLeads.length} leads displayed • Sorted by AI Score
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                        <BrainCircuit className="mr-1 h-3 w-3" />
                        AI Enhanced
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-12">
                          <Checkbox
                            checked={selectedLeads.length === filteredLeads.length && filteredLeads.length > 0}
                            onCheckedChange={(checked) => {
                              setSelectedLeads(checked ? filteredLeads.map(l => l.id) : []);
                            }}
                          />
                        </TableHead>
                        <TableHead>Name & Contact</TableHead>
                        <TableHead>AI Score</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Source</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Value</TableHead>
                        <TableHead>Last Called</TableHead>
                        <TableHead className="w-12"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredLeads
                        .sort((a, b) => b.aiScore - a.aiScore)
                        .map((lead) => (
                        <TableRow key={lead.id} className="hover:bg-muted/50">
                          <TableCell>
                            <Checkbox
                              checked={selectedLeads.includes(lead.id)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setSelectedLeads([...selectedLeads, lead.id]);
                                } else {
                                  setSelectedLeads(selectedLeads.filter(id => id !== lead.id));
                                }
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="font-medium">{lead.name}</div>
                              <div className="text-sm text-muted-foreground flex items-center gap-4">
                                <span className="flex items-center gap-1">
                                  <Mail className="h-3 w-3" />
                                  {lead.email}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Phone className="h-3 w-3" />
                                  {lead.phone}
                                </span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className={`text-lg font-bold ${getAIScoreColor(lead.aiScore)}`}>
                                {lead.aiScore}
                              </div>
                              <div className="flex flex-col text-xs">
                                <span className="text-muted-foreground">AI Score</span>
                                <div className="w-12 bg-muted rounded-full h-1.5 mt-0.5">
                                  <div 
                                    className={`h-full rounded-full ${
                                      lead.aiScore >= 90 ? 'bg-green-400' : 
                                      lead.aiScore >= 70 ? 'bg-yellow-400' : 'bg-red-400'
                                    }`}
                                    style={{ width: `${lead.aiScore}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(lead.status)} variant="secondary">
                              {lead.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm">{lead.source}</span>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3 text-muted-foreground" />
                              <span className="text-sm">{lead.location}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="font-medium">{lead.value}</span>
                          </TableCell>
                          <TableCell>
                            {lead.lastCalled ? (
                              <span className="text-sm text-muted-foreground">{lead.lastCalled}</span>
                            ) : (
                              <span className="text-sm text-yellow-400">Never</span>
                            )}
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <PhoneCall className="mr-2 h-4 w-4" />
                                  Call Now
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Mail className="mr-2 h-4 w-4" />
                                  Send Email
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Calendar className="mr-2 h-4 w-4" />
                                  Schedule Meeting
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Edit className="mr-2 h-4 w-4" />
                                  Edit Details
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-red-400">
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Remove
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* AI Recommendations */}
              <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <BrainCircuit className="h-5 w-5 text-primary" />
                    <CardTitle>AI Recommendations</CardTitle>
                  </div>
                  <CardDescription>
                    Smart suggestions based on lead analysis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="h-4 w-4 text-green-400" />
                        <span className="font-medium">High Priority</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        Contact Sarah Johnson (AI Score: 94) within next 2 hours
                      </p>
                      <Button size="sm" className="bg-green-500/20 text-green-400 hover:bg-green-500/30">
                        Call Now
                      </Button>
                    </div>
                    <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="h-4 w-4 text-yellow-400" />
                        <span className="font-medium">Follow-up Due</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        David Park scheduled callback for today 2PM
                      </p>
                      <Button size="sm" className="bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30">
                        Prepare Call
                      </Button>
                    </div>
                    <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="h-4 w-4 text-purple-400" />
                        <span className="font-medium">AI Insight</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        Facebook leads converting 23% better this week
                      </p>
                      <Button size="sm" className="bg-purple-500/20 text-purple-400 hover:bg-purple-500/30">
                        View Analysis
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'calling' && (
            <div className="space-y-6">
              {/* Calling Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold font-serif tracking-tight">
                    AI Voice Calling System
                  </h2>
                  <p className="text-muted-foreground mt-1">
                    Intelligent outbound and inbound calling with real-time AI assistance
                  </p>
                </div>
                <div className="flex gap-2">
                  <Badge variant="secondary" className={`${isCallActive ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                    <Activity className="mr-1 h-3 w-3" />
                    {isCallActive ? 'Call Active' : 'Standby'}
                  </Badge>
                  <Button variant="outline">
                    <Settings className="mr-2 h-4 w-4" />
                    Call Settings
                  </Button>
                </div>
              </div>

              {/* Active Call Interface */}
              {isCallActive && currentCall && (
                <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                          <PhoneCall className="h-6 w-6 text-green-400" />
                        </div>
                        <div>
                          <CardTitle className="text-green-400">Active Call</CardTitle>
                          <CardDescription>{currentCall.name} • {currentCall.phone}</CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                          <Timer className="mr-1 h-3 w-3" />
                          {formatDuration(callDuration)}
                        </Badge>
                        {isRecording && (
                          <Badge variant="secondary" className="bg-red-500/20 text-red-400">
                            <div className="w-2 h-2 bg-red-400 rounded-full mr-1 animate-pulse" />
                            Recording
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-center gap-4">
                      <Button
                        size="lg"
                        variant={isMuted ? "destructive" : "outline"}
                        onClick={() => setIsMuted(!isMuted)}
                      >
                        {isMuted ? <MicOff className="h-5 w-5" /> : <MicIcon className="h-5 w-5" />}
                        {isMuted ? 'Unmute' : 'Mute'}
                      </Button>
                      
                      <Button
                        size="lg"
                        variant={isRecording ? "destructive" : "outline"}
                        onClick={() => setIsRecording(!isRecording)}
                      >
                        {isRecording ? <Square className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                        {isRecording ? 'Stop Recording' : 'Start Recording'}
                      </Button>
                      
                      <Button
                        size="lg"
                        variant="destructive"
                        onClick={() => endCall('Call Ended')}
                      >
                        <PhoneOff className="h-5 w-5 mr-2" />
                        End Call
                      </Button>
                    </div>
                    
                    {/* Quick Actions During Call */}
                    <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2">
                      <Button size="sm" variant="outline" onClick={() => endCall('Appointment Set')}>
                        <Calendar className="mr-1 h-3 w-3" />
                        Set Appointment
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => endCall('Follow-up Scheduled')}>
                        <Clock className="mr-1 h-3 w-3" />
                        Schedule Follow-up
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => endCall('Not Interested')}>
                        <XCircle className="mr-1 h-3 w-3" />
                        Not Interested
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => endCall('No Answer')}>
                        <PhoneOff className="mr-1 h-3 w-3" />
                        No Answer
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Call Queue */}
                <div className="lg:col-span-1">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle>Call Queue</CardTitle>
                          <CardDescription>
                            {callQueue.length} leads ready to call
                          </CardDescription>
                        </div>
                        <Button size="sm" variant="outline">
                          <RefreshCw className="h-4 w-4 mr-2" />
                          Refresh
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {callQueue.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                          <PhoneCall className="h-8 w-8 mx-auto mb-2 opacity-50" />
                          <p>No leads in queue</p>
                        </div>
                      ) : (
                        callQueue.map((lead, index) => (
                          <div key={lead.id} className="flex items-center justify-between p-3 rounded-lg border bg-card/50">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
                                {index + 1}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-sm truncate">{lead.name}</p>
                                <p className="text-xs text-muted-foreground">{lead.phone}</p>
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge variant="secondary" className="text-xs">
                                    AI: {lead.aiScore}
                                  </Badge>
                                  <span className="text-xs text-muted-foreground">{lead.source}</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-col gap-1">
                              <Button 
                                size="sm" 
                                onClick={() => startCall(lead)}
                                disabled={isCallActive}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                <PhoneCall className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        ))
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Call History & Analytics */}
                <div className="lg:col-span-2">
                  <Tabs defaultValue="history">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="history">Call History</TabsTrigger>
                      <TabsTrigger value="analytics">Performance</TabsTrigger>
                      <TabsTrigger value="scripts">AI Scripts</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="history" className="mt-4">
                      <Card>
                        <CardHeader>
                          <CardTitle>Recent Calls</CardTitle>
                          <CardDescription>Your calling activity today</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {callHistory.map((call) => (
                              <div key={call.id} className="flex items-center justify-between p-3 rounded-lg border">
                                <div className="flex items-center gap-3">
                                  <div className={`w-3 h-3 rounded-full ${
                                    call.outcome === 'Appointment Set' ? 'bg-green-400' :
                                    call.outcome === 'Follow-up Scheduled' ? 'bg-yellow-400' :
                                    call.outcome === 'Not Interested' ? 'bg-red-400' :
                                    'bg-gray-400'
                                  }`} />
                                  <div>
                                    <p className="font-medium text-sm">{call.name}</p>
                                    <p className="text-xs text-muted-foreground">{call.phone}</p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <Badge variant="secondary" className="mb-1">
                                    {call.outcome}
                                  </Badge>
                                  <p className="text-xs text-muted-foreground">
                                    {call.duration} • {call.time}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                    
                    <TabsContent value="analytics" className="mt-4">
                      <Card>
                        <CardHeader>
                          <CardTitle>Today's Performance</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-blue-400">{callHistory.length}</div>
                              <div className="text-sm text-muted-foreground">Total Calls</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-green-400">
                                {callHistory.filter(c => c.outcome === 'Appointment Set').length}
                              </div>
                              <div className="text-sm text-muted-foreground">Appointments</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-yellow-400">
                                {callHistory.filter(c => c.outcome === 'Follow-up Scheduled').length}
                              </div>
                              <div className="text-sm text-muted-foreground">Follow-ups</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-purple-400">
                                {Math.round((callHistory.filter(c => c.outcome === 'Appointment Set').length / callHistory.length) * 100) || 0}%
                              </div>
                              <div className="text-sm text-muted-foreground">Conversion</div>
                            </div>
                          </div>
                          
                          <div className="mt-6">
                            <h4 className="font-medium mb-3">Call Outcomes</h4>
                            <div className="space-y-2">
                              {[
                                { outcome: 'Appointment Set', count: callHistory.filter(c => c.outcome === 'Appointment Set').length, color: 'bg-green-400' },
                                { outcome: 'Follow-up Scheduled', count: callHistory.filter(c => c.outcome === 'Follow-up Scheduled').length, color: 'bg-yellow-400' },
                                { outcome: 'Not Interested', count: callHistory.filter(c => c.outcome === 'Not Interested').length, color: 'bg-red-400' },
                                { outcome: 'No Answer', count: callHistory.filter(c => c.outcome === 'No Answer').length, color: 'bg-gray-400' }
                              ].map((item) => (
                                <div key={item.outcome} className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <div className={`w-3 h-3 rounded-full ${item.color}`} />
                                    <span className="text-sm">{item.outcome}</span>
                                  </div>
                                  <span className="text-sm font-medium">{item.count}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                    
                    <TabsContent value="scripts" className="mt-4">
                      <Card>
                        <CardHeader>
                          <CardTitle>AI-Generated Scripts</CardTitle>
                          <CardDescription>Industry-optimized talking points</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="p-4 rounded-lg bg-primary/5 border-primary/20">
                            <h4 className="font-medium mb-2 flex items-center gap-2">
                              <BrainCircuit className="h-4 w-4 text-primary" />
                              Opening Script - {config.name}
                            </h4>
                            <p className="text-sm text-muted-foreground mb-3">
                              "Hi [Name], this is [Your Name] calling about your recent interest in 
                              {selectedIndustry === 'mortgage' ? 'mortgage services' : 
                               selectedIndustry === 'realestate' ? 'real estate opportunities' :
                               selectedIndustry === 'insurance' ? 'insurance coverage' : 'vehicle financing'}. 
                              I see you're in [Location] and looking at options around [Value]. 
                              Is now a good time to chat for just a couple minutes?"
                            </p>
                            <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                              94% Success Rate
                            </Badge>
                          </div>
                          
                          <div className="p-4 rounded-lg border">
                            <h4 className="font-medium mb-2">Common Objections</h4>
                            <div className="space-y-2 text-sm">
                              <div>
                                <span className="font-medium">"I'm not interested":</span>
                                <span className="text-muted-foreground ml-2">
                                  "I completely understand. Can I ask what specifically you're not interested in?"
                                </span>
                              </div>
                              <div>
                                <span className="font-medium">"I need to think about it":</span>
                                <span className="text-muted-foreground ml-2">
                                  "That makes sense. What specific concerns would help you make the decision?"
                                </span>
                              </div>
                              <div>
                                <span className="font-medium">"Call me back later":</span>
                                <span className="text-muted-foreground ml-2">
                                  "Absolutely. When would be the best time to reach you?"
                                </span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="p-4 rounded-lg border">
                            <h4 className="font-medium mb-2">Closing Techniques</h4>
                            <div className="space-y-1 text-sm text-muted-foreground">
                              <p>• "Based on what you've told me, it sounds like [solution] would be perfect for you."</p>
                              <p>• "Would Tuesday at 2 PM or Wednesday at 10 AM work better for a brief meeting?"</p>
                              <p>• "I have one spot left this week - would you like to reserve it?"</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'coaching' && (
            <div className="space-y-6">
              {/* Coaching Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold font-serif tracking-tight">
                    Live AI Call Coaching
                  </h2>
                  <p className="text-muted-foreground mt-1">
                    Real-time AI coaching with sentiment analysis and live suggestions
                  </p>
                </div>
                <div className="flex gap-2">
                  <Badge variant="secondary" className={`${coachingActive ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                    <Eye className="mr-1 h-3 w-3" />
                    {coachingActive ? 'Coaching Active' : 'Monitoring Off'}
                  </Badge>
                  <Button 
                    variant={coachingActive ? "destructive" : "default"}
                    onClick={coachingActive ? stopCoaching : startCoaching}
                  >
                    {coachingActive ? (
                      <>
                        <Square className="mr-2 h-4 w-4" />
                        Stop Coaching
                      </>
                    ) : (
                      <>
                        <Play className="mr-2 h-4 w-4" />
                        Start Coaching
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Active Calls Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users2 className="h-5 w-5" />
                    Active Calls ({activeCalls.length})
                  </CardTitle>
                  <CardDescription>
                    Monitor and coach ongoing calls across your team
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {activeCalls.map((call) => (
                      <div key={call.id} className="p-4 rounded-lg border bg-card/50 hover:bg-card/80 transition-colors cursor-pointer">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                            <Badge variant="secondary" className="text-xs">
                              {call.status}
                            </Badge>
                          </div>
                          <span className="text-xs text-muted-foreground">{call.duration}</span>
                        </div>
                        
                        <div className="space-y-2">
                          <div>
                            <p className="font-medium text-sm">{call.agent}</p>
                            <p className="text-xs text-muted-foreground">Agent</p>
                          </div>
                          <div>
                            <p className="font-medium text-sm">{call.lead}</p>
                            <p className="text-xs text-muted-foreground">Lead</p>
                          </div>
                        </div>
                        
                        <div className="mt-3 pt-3 border-t">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${getSentimentBg(call.sentiment)}`} />
                              <span className="text-xs text-muted-foreground">Sentiment</span>
                            </div>
                            <span className={`text-xs font-medium ${getSentimentColor(call.sentiment)}`}>
                              {Math.round(call.sentiment * 100)}%
                            </span>
                          </div>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-xs text-muted-foreground">AI Score</span>
                            <span className="text-xs font-medium text-primary">{call.score}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Live Transcript & Analysis */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Live Transcript */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Waves className="h-5 w-5" />
                          <CardTitle>Live Transcript</CardTitle>
                          {coachingActive && (
                            <div className="flex items-center gap-1 text-xs text-green-400">
                              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                              Live
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className={`${getSentimentBg(sentimentScore)} ${getSentimentColor(sentimentScore)}`}>
                            Sentiment: {Math.round(sentimentScore * 100)}%
                          </Badge>
                        </div>
                      </div>
                      <CardDescription>
                        Real-time speech-to-text with AI analysis
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="min-h-64 max-h-96 overflow-auto p-4 rounded-lg bg-muted/20 border">
                        {coachingActive && liveTranscript ? (
                          <div className="space-y-2 text-sm font-mono">
                            {liveTranscript.split('\n').filter(line => line.trim()).map((line, index) => (
                              <div key={index} className={line.startsWith('Agent:') ? 'text-blue-400' : 'text-green-400'}>
                                {line}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="flex items-center justify-center h-32 text-muted-foreground">
                            <div className="text-center">
                              <Headphones className="h-8 w-8 mx-auto mb-2 opacity-50" />
                              <p>Start coaching to see live transcript</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Sentiment Analysis */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Activity className="h-5 w-5" />
                        Real-time Sentiment Analysis
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Current Mood</span>
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${getSentimentBg(sentimentScore)}`} />
                            <span className={`font-medium ${getSentimentColor(sentimentScore)}`}>
                              {sentimentScore >= 0.7 ? 'Positive' : sentimentScore >= 0.4 ? 'Neutral' : 'Negative'}
                            </span>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Engagement Level</span>
                            <span className="font-medium">{Math.round(sentimentScore * 100)}%</span>
                          </div>
                          <Progress value={sentimentScore * 100} className="h-2" />
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                          <div className="text-center">
                            <div className="text-lg font-bold text-green-400">87%</div>
                            <div className="text-xs text-muted-foreground">Voice Confidence</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-blue-400">92%</div>
                            <div className="text-xs text-muted-foreground">Speech Clarity</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-purple-400">156</div>
                            <div className="text-xs text-muted-foreground">Words/Min</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* AI Coaching Panel */}
                <div className="space-y-6">
                  {/* Live Suggestions */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BrainCircuit className="h-5 w-5 text-primary" />
                        AI Suggestions
                      </CardTitle>
                      <CardDescription>
                        Real-time coaching prompts
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {coachingSuggestions.map((suggestion) => (
                        <div key={suggestion.id} className={`p-3 rounded-lg border ${
                          suggestion.used ? 'bg-green-500/5 border-green-500/20' : 'bg-card'
                        }`}>
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <Badge variant="secondary" className="text-xs">
                              {suggestion.type}
                            </Badge>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Target className="h-3 w-3" />
                              {Math.round(suggestion.confidence * 100)}%
                            </div>
                          </div>
                          <p className="text-sm mb-3">{suggestion.text}</p>
                          <Button 
                            size="sm" 
                            variant={suggestion.used ? "secondary" : "default"}
                            className="w-full"
                            onClick={() => useSuggestion(suggestion.id)}
                            disabled={suggestion.used}
                          >
                            {suggestion.used ? (
                              <>
                                <CheckCircle className="mr-1 h-3 w-3" />
                                Used
                              </>
                            ) : (
                              'Use Suggestion'
                            )}
                          </Button>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Performance Tracking */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Session Performance</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Script Adherence</span>
                          <span className="font-medium text-green-400">94%</span>
                        </div>
                        <Progress value={94} className="h-2" />
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Objection Handling</span>
                          <span className="font-medium text-blue-400">87%</span>
                        </div>
                        <Progress value={87} className="h-2" />
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Closing Technique</span>
                          <span className="font-medium text-yellow-400">78%</span>
                        </div>
                        <Progress value={78} className="h-2" />
                        
                        <div className="pt-3 border-t">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-primary">89</div>
                            <div className="text-sm text-muted-foreground">Overall Score</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <MessageSquare className="mr-2 h-3 w-3" />
                        Send Script Prompt
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <AlertTriangle className="mr-2 h-3 w-3" />
                        Flag for Review
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Star className="mr-2 h-3 w-3" />
                        Mark as Training Example
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Download className="mr-2 h-3 w-3" />
                        Export Session
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'integrations' && (
            <div className="space-y-6">
              {/* Integrations Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold font-serif tracking-tight">
                    Integration Management
                  </h2>
                  <p className="text-muted-foreground mt-1">
                    Connect your CRM, social media, and marketing platforms with AI-powered data enrichment
                  </p>
                </div>
                <div className="flex gap-2">
                  <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                    <CheckCircle className="mr-1 h-3 w-3" />
                    {connectedIntegrations.length} Connected
                  </Badge>
                  <Button>
                    <Globe className="mr-2 h-4 w-4" />
                    Add Integration
                  </Button>
                </div>
              </div>

              {/* Integration Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-gradient-to-br from-card to-card/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Active Integrations</p>
                        <p className="text-2xl font-bold">{connectedIntegrations.length}</p>
                      </div>
                      <Globe className="h-8 w-8 text-primary" />
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gradient-to-br from-card to-card/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Leads Today</p>
                        <p className="text-2xl font-bold text-green-400">{totalLeadsToday}</p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-green-400" />
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gradient-to-br from-card to-card/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Avg Health Score</p>
                        <p className="text-2xl font-bold text-blue-400">
                          {Math.round(connectedIntegrations.reduce((sum, i) => sum + i.health, 0) / connectedIntegrations.length)}%
                        </p>
                      </div>
                      <Activity className="h-8 w-8 text-blue-400" />
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gradient-to-br from-card to-card/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Sync Errors</p>
                        <p className="text-2xl font-bold text-red-400">
                          {integrations.filter(i => i.status === 'Error').length}
                        </p>
                      </div>
                      <AlertCircle className="h-8 w-8 text-red-400" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Integration Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {integrations.map((integration) => (
                  <Card key={integration.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="text-2xl">{integration.icon}</div>
                          <div>
                            <CardTitle className="text-lg">{integration.name}</CardTitle>
                            <CardDescription>{integration.type}</CardDescription>
                          </div>
                        </div>
                        <Badge variant="secondary" className={getIntegrationStatusColor(integration.status)}>
                          {integration.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">{integration.description}</p>
                      
                      {/* Health Score */}
                      {integration.status === 'Connected' && (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Health Score</span>
                            <span className={`font-medium ${getHealthColor(integration.health)}`}>
                              {integration.health}%
                            </span>
                          </div>
                          <Progress value={integration.health} className="h-2" />
                        </div>
                      )}
                      
                      {/* Stats */}
                      <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                        <div>
                          <div className="text-lg font-bold text-primary">{integration.leadsToday}</div>
                          <div className="text-xs text-muted-foreground">Leads Today</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">{integration.lastSync}</div>
                          <div className="text-xs text-muted-foreground">Last Sync</div>
                        </div>
                      </div>
                      
                      {/* Actions */}
                      <div className="flex gap-2 pt-2">
                        {integration.status === 'Connected' && (
                          <>
                            <Button size="sm" variant="outline" className="flex-1">
                              <Settings className="mr-1 h-3 w-3" />
                              Configure
                            </Button>
                            <Button size="sm" variant="outline">
                              <RefreshCw className="h-3 w-3" />
                            </Button>
                          </>
                        )}
                        {integration.status === 'Error' && (
                          <>
                            <Button size="sm" variant="destructive" className="flex-1">
                              <AlertCircle className="mr-1 h-3 w-3" />
                              Fix Error
                            </Button>
                            <Button size="sm" variant="outline">
                              <RefreshCw className="h-3 w-3" />
                            </Button>
                          </>
                        )}
                        {integration.status === 'Pending' && (
                          <Button size="sm" className="flex-1">
                            <CheckCircle className="mr-1 h-3 w-3" />
                            Complete Setup
                          </Button>
                        )}
                        {integration.status === 'Disabled' && (
                          <Button size="sm" variant="outline" className="flex-1">
                            <Play className="mr-1 h-3 w-3" />
                            Enable
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* AI Integration Features */}
              <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <BrainCircuit className="h-5 w-5 text-primary" />
                    <CardTitle>AI-Powered Integration Features</CardTitle>
                  </div>
                  <CardDescription>
                    Advanced AI capabilities that enhance your integrations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="h-4 w-4 text-green-400" />
                        <span className="font-medium">Smart Data Mapping</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Automatically maps fields between different platforms using AI pattern recognition
                      </p>
                      <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                        Active on 6 integrations
                      </Badge>
                    </div>
                    
                    <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="h-4 w-4 text-purple-400" />
                        <span className="font-medium">Lead Enrichment</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Enriches incoming leads with additional data points and AI scoring
                      </p>
                      <Badge variant="secondary" className="bg-purple-500/20 text-purple-400">
                        +47% data completeness
                      </Badge>
                    </div>
                    
                    <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="h-4 w-4 text-blue-400" />
                        <span className="font-medium">Auto-Healing</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Automatically resolves common integration issues and connection problems
                      </p>
                      <Badge variant="secondary" className="bg-blue-500/20 text-blue-400">
                        98.5% uptime
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Integration Analytics */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Integration Performance</CardTitle>
                    <CardDescription>Lead volume by source over the past 7 days</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {connectedIntegrations.map((integration) => (
                        <div key={integration.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-sm">{integration.icon}</span>
                            <span className="text-sm font-medium">{integration.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-20 bg-muted rounded-full h-2">
                              <div 
                                className="h-full bg-primary rounded-full" 
                                style={{ width: `${(integration.leadsToday / Math.max(...integrations.map(i => i.leadsToday))) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium w-8 text-right">{integration.leadsToday}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Sync Status & Health</CardTitle>
                    <CardDescription>Real-time monitoring of integration health</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {integrations.map((integration) => (
                        <div key={integration.id} className="flex items-center justify-between p-3 rounded-lg border bg-card/50">
                          <div className="flex items-center gap-3">
                            <div className="text-sm">{integration.icon}</div>
                            <div className="flex-1">
                              <p className="text-sm font-medium">{integration.name}</p>
                              <p className="text-xs text-muted-foreground">{integration.lastSync}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${
                              integration.status === 'Connected' ? 'bg-green-400' :
                              integration.status === 'Error' ? 'bg-red-400' :
                              integration.status === 'Pending' ? 'bg-yellow-400' :
                              'bg-gray-400'
                            }`} />
                            {integration.status === 'Connected' && (
                              <span className={`text-xs ${getHealthColor(integration.health)}`}>
                                {integration.health}%
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === 'appointments' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold font-serif tracking-tight">
                    {config.terminology.appointment} Scheduler
                  </h2>
                  <p className="text-muted-foreground mt-1">
                    AI-powered appointment scheduling with smart conflict detection
                  </p>
                </div>
                <Button onClick={() => setShowScheduleDialog(true)}>
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule New
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-blue-400">{appointments.length}</div>
                    <div className="text-sm text-muted-foreground">Total Scheduled</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-green-400">
                      {appointments.filter(a => a.status === 'Confirmed').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Confirmed</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-yellow-400">
                      {appointments.filter(a => a.status === 'Pending').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Pending</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-primary">94%</div>
                    <div className="text-sm text-muted-foreground">Show Rate</div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Upcoming {config.terminology.appointment}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {appointments.map((appointment) => (
                      <div key={appointment.id} className="flex items-center justify-between p-4 rounded-lg border">
                        <div className="flex items-center gap-4">
                          <div className={`w-3 h-3 rounded-full ${
                            appointment.status === 'Confirmed' ? 'bg-green-400' : 'bg-yellow-400'
                          }`} />
                          <div>
                            <p className="font-medium">{appointment.leadName}</p>
                            <p className="text-sm text-muted-foreground">
                              {appointment.date} at {appointment.time} ({appointment.duration} min)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary">AI: {appointment.aiScore}</Badge>
                          <Badge variant="secondary" className={getIntegrationStatusColor(appointment.status)}>
                            {appointment.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab !== 'dashboard' && activeTab !== 'analytics' && activeTab !== 'leads' && activeTab !== 'calling' && activeTab !== 'coaching' && activeTab !== 'integrations' && activeTab !== 'appointments' && (
            <div className="flex flex-col items-center justify-center h-96 text-center space-y-4">
              <div className={`p-4 rounded-full bg-gradient-to-br ${config.color} opacity-20`}>
                <Bot className="h-12 w-12" />
              </div>
              <h3 className="text-2xl font-bold">Coming Soon</h3>
              <p className="text-muted-foreground max-w-md">
                The {activeTab} section is being enhanced with AI-powered features. 
                Stay tuned for advanced capabilities!
              </p>
              <Button variant="outline">
                <Zap className="mr-2 h-4 w-4" />
                Request Early Access
              </Button>
            </div>
          )}
        </main>
      </div>
      
      {/* CSV Upload Dialog */}
      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileSpreadsheet className="h-5 w-5" />
              AI-Powered CSV Import
            </DialogTitle>
            <DialogDescription>
              Import your {config.terminology.leads.toLowerCase()} with intelligent column detection and mapping
            </DialogDescription>
          </DialogHeader>
          
          {uploadStep === 'upload' && (
            <div className="space-y-6">
              <div 
                {...getRootProps()} 
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                  isDragActive 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <input {...getInputProps()} />
                <div className="space-y-4">
                  <div className="mx-auto w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileSpreadsheet className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-lg font-medium">
                      {isDragActive ? 'Drop your CSV file here' : 'Upload CSV File'}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Drag and drop your file here, or click to browse
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Supports CSV, Excel (.xlsx), and TXT files
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-card border">
                  <div className="flex items-center gap-2 mb-2">
                    <BrainCircuit className="h-4 w-4 text-primary" />
                    <span className="font-medium">AI Column Detection</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Automatically detects and maps your columns to standard fields
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-card border">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="h-4 w-4 text-green-400" />
                    <span className="font-medium">Industry Optimization</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Optimized for {config.name.toLowerCase()} with custom field mapping
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-card border">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />
                    <span className="font-medium">Data Validation</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Validates phone numbers, emails, and other data formats
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {uploadStep === 'mapping' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium">Column Mapping</h3>
                  <p className="text-sm text-muted-foreground">
                    Review and adjust the AI-detected column mappings
                  </p>
                </div>
                <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                  {csvData.length} rows detected
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-auto">
                {csvColumns.map((column, index) => (
                  <div key={index} className="p-4 rounded-lg border bg-card space-y-3">
                    <div>
                      <label className="text-sm font-medium">{column}</label>
                      <p className="text-xs text-muted-foreground">
                        Sample: {csvData[0] && csvData[0][column]}
                      </p>
                    </div>
                    <Select 
                      value={columnMapping[column] || 'ignore'} 
                      onValueChange={(value) => 
                        setColumnMapping({...columnMapping, [column]: value})
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ignore">Ignore Column</SelectItem>
                        <SelectItem value="name">Name</SelectItem>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="phone">Phone</SelectItem>
                        <SelectItem value="company">Company</SelectItem>
                        <SelectItem value="location">Location</SelectItem>
                        <SelectItem value="notes">Notes</SelectItem>
                        <SelectItem value="source">Source</SelectItem>
                        {selectedIndustry === 'mortgage' && (
                          <>
                            <SelectItem value="loan_amount">Loan Amount</SelectItem>
                            <SelectItem value="credit_score">Credit Score</SelectItem>
                            <SelectItem value="property_type">Property Type</SelectItem>
                          </>
                        )}
                        {selectedIndustry === 'realestate' && (
                          <>
                            <SelectItem value="budget">Budget</SelectItem>
                            <SelectItem value="property_type">Property Type</SelectItem>
                            <SelectItem value="timeline">Timeline</SelectItem>
                          </>
                        )}
                        <SelectItem value="custom">Custom Field</SelectItem>
                      </SelectContent>
                    </Select>
                    {columnMapping[column] && columnMapping[column] !== 'ignore' && (
                      <Badge variant="secondary" className="bg-primary/20 text-primary">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        Mapped
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="flex gap-3">
                <Button variant="outline" onClick={resetUpload}>
                  Start Over
                </Button>
                <Button onClick={() => setUploadStep('preview')} className="flex-1">
                  Preview Import
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
          
          {uploadStep === 'preview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium">Import Preview</h3>
                <p className="text-sm text-muted-foreground">
                  Review the first 5 rows before importing
                </p>
              </div>
              
              <div className="rounded-lg border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      {Object.entries(columnMapping)
                        .filter(([_, mapped]) => mapped !== 'ignore')
                        .map(([column, mapped]) => (
                        <TableHead key={column}>
                          {mapped === 'custom' ? column : mapped}
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {csvData.slice(0, 5).map((row, index) => (
                      <TableRow key={index}>
                        {Object.entries(columnMapping)
                          .filter(([_, mapped]) => mapped !== 'ignore')
                          .map(([column, _]) => (
                          <TableCell key={column} className="max-w-32 truncate">
                            {row[column]}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              
              <div className="p-4 rounded-lg bg-primary/5 border-primary/20">
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Import Summary</p>
                    <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                      <li>• {csvData.length} total rows will be imported</li>
                      <li>• {Object.values(columnMapping).filter(m => m !== 'ignore').length} columns mapped</li>
                      <li>• AI scoring will be applied to all new leads</li>
                      <li>• Duplicate detection will be performed</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setUploadStep('mapping')}>    
                  Back to Mapping
                </Button>
                <Button onClick={processImport} className="flex-1 bg-green-600 hover:bg-green-700">
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Import {csvData.length} {config.terminology.leads}
                </Button>
              </div>
            </div>
          )}
          
          {uploadStep === 'complete' && (
            <div className="space-y-6 text-center">
              <div className="mx-auto w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center">
                <CheckCircle2 className="h-8 w-8 text-green-500" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-green-500">Import Successful!</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {csvData.length} {config.terminology.leads.toLowerCase()} have been imported and AI scored
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-green-500">{csvData.length}</div>
                  <div className="text-sm text-muted-foreground">Imported</div>
                </div>
                <div className="p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-blue-500">{Math.floor(csvData.length * 0.23)}</div>
                  <div className="text-sm text-muted-foreground">High AI Score</div>
                </div>
                <div className="p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-yellow-500">{Math.floor(csvData.length * 0.05)}</div>
                  <div className="text-sm text-muted-foreground">Duplicates Found</div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
