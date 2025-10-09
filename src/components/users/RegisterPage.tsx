"use client";
import React, { useState, useEffect, useCallback } from "react";
import { userForm } from "../../types/UserTypes";
import { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Timeline } from "../ui/timeline";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { registerUser } from "@/services/userService";
import { supabase } from "@/lib/supabase/client";
import { db } from "@/constatnts/db-details";

function debounce(func: Function, delay: number) {
  let timeoutId: NodeJS.Timeout;
  return (...args: any[]) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

function normalizeCollegeKey(s?: string) {
  if (!s) return "";
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "") 
    .replace(/\s+/g, " ")
    .trim();
}

function toTitleCase(s: string) {
  return s
    .toLowerCase()
    .split(" ")
    .map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : ""))
    .join(" ");
}

const RegisterPage = ({ user }: { user: User | null }) => {
  const router = useRouter();
  const [formData, setFormData] = useState<userForm>({
    username: "",
    firstName: "",
    lastName: "",
    mobileNumber: "",
    department: "",
    yearOfStudy: 0,
    yearOfPassing: 0,
    collegeName: "",
    package: "full",
  });
  const [allColleges, setAllColleges] = useState<string[]>([]);
  const [collegeSuggestions, setCollegeSuggestions] = useState<string[]>([]);
  const [isOtherSelected, setIsOtherSelected] = useState(false);
  const [collegeInput, setCollegeInput] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoadingColleges, setIsLoadingColleges] = useState(false);

  if (!user) {
    return <div className="text-white">Please log in to register</div>;
  }

  // Fetch all colleges from database on component mount
  const fetchAllColleges = useCallback(async () => {
    setIsLoadingColleges(true);
    try {
      const { data, error } = await supabase
        .from(db.tables.SAVED_USER_TABLE)
        .select("college")
        .not("college", "is", null)
        .order("college");

      if (error) {
        console.error("Error fetching colleges:", error);
        return;
      }

      // Extract unique college names and normalize them
      const map = new Map<string, string>();
      data
        .map((item) => item.college)
        .filter(Boolean)
        .forEach((raw) => {
          const key = normalizeCollegeKey(raw as string);
          if (!map.has(key)) {
            map.set(key, toTitleCase((raw as string).trim()));
          }
        });

      const colleges = Array.from(map.values());
      setAllColleges(colleges);
    } catch (error) {
      console.error("Error fetching all colleges:", error);
    } finally {
      setIsLoadingColleges(false);
    }
  }, []);

  useEffect(() => {
    fetchAllColleges();
  }, [fetchAllColleges]);

  // Filter colleges based on search input from allColleges
  const filterCollegeSuggestions = useCallback(
    debounce((query: string) => {
      if (query.length < 2) {
        // Show some popular colleges when query is short
        const popularColleges = allColleges
          .filter(college => college !== "Jalpaiguri Government Engineering College")
          .slice(0, 8);
        setCollegeSuggestions(popularColleges);
        setIsDropdownOpen(popularColleges.length > 0);
        return;
      }

      const filtered = allColleges.filter(college =>
        normalizeCollegeKey(college).includes(normalizeCollegeKey(query))
      ).slice(0, 10);

      setCollegeSuggestions(filtered);
      setIsDropdownOpen(true);
    }, 200),
    [allColleges]
  );

  useEffect(() => {
    if (isOtherSelected) {
      filterCollegeSuggestions(collegeInput);
    } else {
      setCollegeSuggestions([]);
      setIsDropdownOpen(false);
    }
  }, [collegeInput, isOtherSelected, filterCollegeSuggestions]);

  const handleCollegeSelect = (value: string) => {
    if (value === "other") {
      setIsOtherSelected(true);
      setFormData({ ...formData, collegeName: "", package: "notJGEC" });
      setCollegeInput("");
      // Show initial suggestions when "Other" is selected
      const initialSuggestions = allColleges
        .filter(college => college !== "Jalpaiguri Government Engineering College")
        .slice(0, 8);
      setCollegeSuggestions(initialSuggestions);
      setIsDropdownOpen(true);
    } else {
      setIsOtherSelected(false);
      setFormData({
        ...formData,
        collegeName: value,
        package: value === "Jalpaiguri Government Engineering College" ? "full" : "notJGEC",
      });
      setCollegeInput(value);
      setIsDropdownOpen(false);
    }
  };

  const handleCollegeInputChange = (value: string) => {
    setCollegeInput(value);
    if (isOtherSelected) {
      setFormData({ ...formData, collegeName: value, package: "notJGEC" });
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setCollegeInput(suggestion);
    setFormData({ ...formData, collegeName: suggestion, package: "notJGEC" });
    setIsDropdownOpen(false);
  };

  const handleInputFocus = () => {
    if (collegeInput.length === 0 && allColleges.length > 0) {
      const initialSuggestions = allColleges
        .filter(college => college !== "Jalpaiguri Government Engineering College")
        .slice(0, 8);
      setCollegeSuggestions(initialSuggestions);
    }
    setIsDropdownOpen(true);
  };

  const handleInputBlur = () => {
    setTimeout(() => setIsDropdownOpen(false), 200);
  };

  const handleRegister = async () => {
    if (formData.mobileNumber.length !== 10) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }
    if (formData.yearOfStudy === 0) {
      alert("Please select your year of study");
      return;
    }
    if (formData.yearOfPassing === 0) {
      alert("Please enter your year of passing");
      return;
    }
    if (!formData.collegeName) {
      alert("Please select or enter a college name");
      return;
    }
    try {
      console.log("Register called");
      const cleanedCollege = toTitleCase(formData.collegeName.trim());
      const payload: typeof formData = {
        ...formData,
        collegeName: cleanedCollege,
        package: cleanedCollege === "Jalpaiguri Government Engineering College" ? "full" : "notJGEC",
      };

      await registerUser(user, payload);
      router.push("/users/me");
    } catch (error) {
      console.log(error);
    }
  };

  const data = [
    {
      title: "Personal Information",
      content: (
        <form>
          <div className="grid grid-cols-1 gap-8">
            <Input
              type="text"
              placeholder="Username"
              name="username"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            />
            <Input
              type="text"
              placeholder="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
            />
            <Input
              type="text"
              placeholder="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            />
            <Input
              type="tel"
              placeholder="Mobile Number"
              name="mobileNumber"
              value={formData.mobileNumber}
              onChange={(e) =>
                setFormData({ ...formData, mobileNumber: e.target.value })
              }
            />
          </div>
        </form>
      ),
    },
    {
      title: "Department Details",
      content: (
        <form>
          <div className="grid grid-cols-1 gap-8">
            <Input
              type="text"
              placeholder="Department"
              name="department"
              value={formData.department}
              onChange={(e) =>
                setFormData({ ...formData, department: e.target.value })
              }
            />
            <Select
              onValueChange={(value) => setFormData({ ...formData, yearOfStudy: parseInt(value) })}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Year of Study" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1st Year</SelectItem>
                <SelectItem value="2">2nd Year</SelectItem>
                <SelectItem value="3">3rd Year</SelectItem>
                <SelectItem value="4">4th Year</SelectItem>
                <SelectItem value="5">5th Year</SelectItem>
              </SelectContent>
            </Select>
            <Input
              type="number"
              placeholder="Year of Passing (e.g., 2026)"
              name="yearOfPassing"
              value={formData.yearOfPassing === 0 ? "" : formData.yearOfPassing}
              onChange={(e) =>
                setFormData({ ...formData, yearOfPassing: parseInt(e.target.value) || 0 })
              }
              min="2000"
              max="2100"
            />
            <div className="relative">
              <Select onValueChange={handleCollegeSelect} value={isOtherSelected ? "other" : formData.collegeName}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select College" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Jalpaiguri Government Engineering College">
                    Jalpaiguri Government Engineering College
                  </SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              {isOtherSelected && (
                <div className="mt-2 relative">
                  <Input
                    type="text"
                    placeholder="Search college name..."
                    value={collegeInput}
                    onChange={(e) => handleCollegeInputChange(e.target.value)}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                  />
                  {isLoadingColleges && collegeInput.length === 0 && (
                    <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg mt-1">
                      <div className="px-4 py-2 text-sm text-gray-500">Loading colleges...</div>
                    </div>
                  )}
                  {isDropdownOpen && collegeSuggestions.length > 0 && (
                    <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto mt-1">
                      <div className="px-3 py-2 text-xs text-gray-500 border-b bg-gray-50">
                        Suggestions ({collegeSuggestions.length})
                      </div>
                      {collegeSuggestions.map((suggestion, index) => (
                        <div
                          key={index}
                          className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            handleSuggestionClick(suggestion);
                          }}
                        >
                          {suggestion}
                        </div>
                      ))}
                    </div>
                  )}
                  {isDropdownOpen && collegeInput.trim().length >= 2 && collegeSuggestions.length === 0 && (
                    <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg mt-1">
                      <div className="px-4 py-2 text-sm text-gray-500">
                        No colleges found matching "{collegeInput} ! No Problem Register One !"
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </form>
      ),
    },
    {
      title: "Register",
      content: (
        <div className="justify-left flex h-40 w-full items-center">
          <Button onClick={handleRegister}>
            <span className="text-lg font-semibold">Register Now</span>
          </Button>
        </div>
      ),
    },
  ];
  return <Timeline data={data} />;
};

export default RegisterPage;