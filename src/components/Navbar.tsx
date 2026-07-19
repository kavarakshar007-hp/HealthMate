import React, { useState } from 'react';
import { ActiveTab } from '../types';
import { Activity, Bell, Shield, User, Heart, Settings, Menu, X, HelpCircle, DollarSign } from 'lucide-react';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  user: { name: string; email: string; healthScore: number };
}

export default function Navbar({ activeTab, setActiveTab, user }: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  const navItems = [
    { id: 'dashboard' as ActiveTab, label: 'Portal', icon: Activity },
    { id: 'symptoms' as ActiveTab, label: 'Symptom Checker', icon: Heart },
    { id: 'medicine' as ActiveTab, label: 'Med Assistant', icon: Shield },
    { id: 'locker' as ActiveTab, label: 'Health Locker', icon: Shield },
    { id: 'hospitals' as ActiveTab, label: 'Hospitals', icon: Heart },
    { id: 'cost' as ActiveTab, label: 'Cost Estimator', icon: DollarSign },
    { id: 'emergency' as ActiveTab, label: 'Emergency Guide', icon: Shield, isEmergency: true },
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Brand Logo */}
          <div 
            onClick={() => setActiveTab('landing')} 
            className="flex items-center space-x-2 cursor-pointer group"
            id="brand-logo"
          >
            <div className="p-2 bg-sky-50 rounded-xl group-hover:bg-sky-100 transition-colors">
              <Activity className="h-6 w-6 text-sky-600 heart-pulse" />
            </div>
            <div>
              <span className="font-sans font-extrabold text-xl tracking-tight text-slate-800">
                HealthMate <span className="text-sky-600 font-medium">AI</span>
              </span>
              <span className="block text-[9px] text-slate-400 font-mono tracking-wider uppercase">Family Clinical Guide</span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex space-x-1" id="desktop-nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    item.isEmergency 
                      ? 'bg-rose-50 text-rose-600 hover:bg-rose-100 font-semibold border border-rose-200' 
                      : isActive
                        ? 'bg-sky-50 text-sky-700 shadow-sm border border-sky-100/50'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${item.isEmergency ? 'text-rose-500 animate-pulse' : isActive ? 'text-sky-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Utility Buttons */}
          <div className="hidden lg:flex items-center space-x-4" id="nav-utilities">
            {/* General Disclaimer */}
            <div className="text-[11px] font-medium text-slate-500 bg-slate-50 border border-slate-100 rounded-lg py-1.5 px-3 max-w-[200px] leading-tight font-sans">
              🔒 Educational Triage Only
            </div>

            {/* Notification bell */}
            <div className="relative">
              <button
                id="btn-notifications"
                onClick={() => setNotificationOpen(!notificationOpen)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-all relative"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-amber-500"></span>
              </button>

              {notificationOpen && (
                <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 animate-in fade-in slide-in-from-top-3 duration-200 z-50">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Alerts & Notifications</h4>
                    <span className="text-[10px] bg-sky-50 text-sky-600 font-semibold px-2 py-0.5 rounded-full">New</span>
                  </div>
                  <div className="space-y-2.5">
                    <div className="p-2 rounded-xl bg-sky-50/50 border border-sky-100 text-xs">
                      <p className="font-semibold text-slate-800">💊 Afternoon Dose Reminder</p>
                      <p className="text-slate-500 mt-0.5">Amoxicillin is due in 30 minutes (01:30 PM).</p>
                    </div>
                    <div className="p-2 rounded-xl bg-amber-50/50 border border-amber-100 text-xs">
                      <p className="font-semibold text-slate-800">📉 Vitamin D3 Warning</p>
                      <p className="text-slate-500 mt-0.5">Your analyzed Blood Report shows Vitamin D3 level of 21.5 (Low).</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* User Dropdown */}
            <div className="relative">
              <button
                id="btn-profile-dropdown"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-2.5 p-1.5 hover:bg-slate-50 rounded-xl transition-all"
              >
                <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-sky-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold shadow-md">
                  {user.name.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-800">{user.name}</p>
                  <p className="text-[10px] text-slate-400 font-mono">Score: {user.healthScore}/100</p>
                </div>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 animate-in fade-in slide-in-from-top-3 duration-200 z-50">
                  <div className="px-3 py-2 border-b border-slate-50 mb-1 text-xs">
                    <p className="font-semibold text-slate-700">{user.name}</p>
                    <p className="text-slate-400">{user.email}</p>
                  </div>
                  <button 
                    onClick={() => { setActiveTab('profile'); setDropdownOpen(false); }}
                    className="w-full flex items-center space-x-2.5 px-3 py-2 text-xs text-slate-600 hover:bg-sky-50 rounded-lg transition-colors text-left"
                  >
                    <User className="h-4 w-4 text-slate-400" />
                    <span>My Family Profile</span>
                  </button>
                  <button 
                    onClick={() => { setActiveTab('settings'); setDropdownOpen(false); }}
                    className="w-full flex items-center space-x-2.5 px-3 py-2 text-xs text-slate-600 hover:bg-sky-50 rounded-lg transition-colors text-left"
                  >
                    <Settings className="h-4 w-4 text-slate-400" />
                    <span>Settings & Security</span>
                  </button>
                  <button 
                    onClick={() => { setActiveTab('pricing'); setDropdownOpen(false); }}
                    className="w-full flex items-center space-x-2.5 px-3 py-2 text-xs text-slate-600 hover:bg-sky-50 rounded-lg transition-colors text-left"
                  >
                    <DollarSign className="h-4 w-4 text-slate-400" />
                    <span>Upgrade Plan</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => setActiveTab('emergency')}
              className="p-2 bg-rose-50 text-rose-600 rounded-xl border border-rose-200"
            >
              <Heart className="h-5 w-5 text-rose-500 animate-pulse" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:bg-slate-50 rounded-xl"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile nav drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white py-3 px-4 space-y-1 shadow-inner animate-in fade-in duration-150">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  item.isEmergency
                    ? 'bg-rose-500 text-white font-semibold shadow-md'
                    : isActive
                      ? 'bg-sky-50 text-sky-700'
                      : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className={`h-5 w-5 ${item.isEmergency ? 'text-white' : isActive ? 'text-sky-600' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
          
          <div className="pt-3 border-t border-slate-100 mt-2">
            <div className="flex items-center space-x-3 p-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-sky-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold">
                {user.name.charAt(0)}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800">{user.name}</p>
                <p className="text-[10px] text-slate-400">{user.email}</p>
              </div>
            </div>
            <button
              onClick={() => { setActiveTab('profile'); setMobileMenuOpen(false); }}
              className="w-full text-left px-4 py-2.5 text-xs text-slate-600 hover:bg-slate-50 rounded-lg flex items-center space-x-2"
            >
              <User className="h-4 w-4 text-slate-400" />
              <span>Family Profile</span>
            </button>
            <button
              onClick={() => { setActiveTab('settings'); setMobileMenuOpen(false); }}
              className="w-full text-left px-4 py-2.5 text-xs text-slate-600 hover:bg-slate-50 rounded-lg flex items-center space-x-2"
            >
              <Settings className="h-4 w-4 text-slate-400" />
              <span>Settings</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
