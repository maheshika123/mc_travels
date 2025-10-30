"use client";

import { useState, useRef, useEffect } from "react";
import type { ChangeEvent } from "react";
import { FiMapPin, FiCalendar, FiUsers, FiChevronDown } from "react-icons/fi";

type TabKey = "flights" | "hotels" | "tours";

interface DropdownProps {
  placeholder: string;
  icon?: React.ReactNode;
  options?: string[];
  value?: string;
  onChange?: (value: string) => void;
}

function DropdownInput({ placeholder, icon, options = [], value, onChange }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(value || "");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option: string) => {
    setSelectedValue(option);
    onChange?.(option);
    setIsOpen(false);
  };

  return (
    <div className="dropdown-wrapper" ref={dropdownRef}>
      <div className="dropdown-input" onClick={() => setIsOpen(!isOpen)}>
        {icon && <span className="input-icon">{icon}</span>}
        <input
          type="text"
          placeholder={placeholder}
          value={selectedValue}
          readOnly
          className="panel-input"
        />
        <FiChevronDown className={`chevron-icon ${isOpen ? "is-open" : ""}`} />
      </div>
      {isOpen && options.length > 0 && (
        <div className="dropdown-menu">
          {options.map((option, idx) => (
            <div
              key={idx}
              className="dropdown-item"
              onClick={() => handleSelect(option)}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface DateInputProps {
  label: string;
  value?: string;
  onChange?: (value: string) => void;
}

function DateInput({ label, value, onChange }: DateInputProps) {
  const [dateValue, setDateValue] = useState(value || "");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setDateValue(newValue);
    onChange?.(newValue);
  };

  return (
    <div className="date-input-wrapper">
      <div className="input-wrapper">
        <FiCalendar className="input-icon" />
        <input
          ref={inputRef}
          type="date"
          className="panel-input date-input"
          value={dateValue}
          onChange={handleChange}
          data-label={label}
        />
        <FiChevronDown className="chevron-icon date-chevron" />
        <span className="date-label-placeholder">{label}</span>
      </div>
    </div>
  );
}

export default function HeroTabs() {
  const [activeTab, setActiveTab] = useState<TabKey>("flights");

  // Sample data for dropdowns
  const cities = ["New York", "Los Angeles", "London", "Paris", "Tokyo", "Dubai", "Sydney"];
  const travellerOptions = ["1 Adult, Economy", "2 Adults, Economy", "1 Adult, Business", "2 Adults, Business", "Family"];
  const guestsOptions = ["1 Guest", "2 Guests", "3 Guests", "4+ Guests"];

  return (
    <div className="hero-tabs">
      <div className="hero-tabs__tabs" role="tablist" aria-label="Search category">
        {(
          [
            { key: "flights", label: "FLIGHTS" },
            { key: "hotels", label: "HOTELS" },
            { key: "tours", label: "TOURS" },
          ] as { key: TabKey; label: string }[]
        ).map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={activeTab === t.key}
            className={`hero-tabs__tab ${activeTab === t.key ? "is-active" : ""}`}
            onClick={() => setActiveTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="hero-tabs__panel" role="tabpanel">
        {activeTab === "flights" && (
          <div className="panel-grid">
            <DropdownInput
              placeholder="From"
              icon={<FiMapPin />}
              options={cities}
            />
            <DropdownInput
              placeholder="To"
              icon={<FiMapPin />}
              options={cities}
            />
            <DateInput label="Departure Date" />
            <DateInput label="Return Date" />
            <DropdownInput
              placeholder="Travellers, Class"
              icon={<FiUsers />}
              options={travellerOptions}
            />
            <button className="panel-cta">
               Flights</button>
          </div>
        )}
        {activeTab === "hotels" && (
          <div className="panel-grid">
            <input className="panel-input" placeholder="Destination or Hotel" />
            <DateInput label="Check-in" />
            <DateInput label="Check-out" />
            <DropdownInput
              placeholder="Guests"
              icon={<FiUsers />}
              options={guestsOptions}
            />
            <button className="panel-cta">  Hotels</button>
          </div>
        )}
        {activeTab === "tours" && (
          <div className="panel-grid">
            <DropdownInput
              placeholder="Location"
              icon={<FiMapPin />}
              options={cities}
            />
            <DateInput label="Date" />
            <DropdownInput
              placeholder="Guests"
              icon={<FiUsers />}
              options={guestsOptions}
            />
            <button className="panel-cta"> Tours</button>
          </div>
        )}
      </div>
    </div>
  );
}


