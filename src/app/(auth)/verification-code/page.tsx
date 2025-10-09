"use client";
import * as React from "react";
import { Box, Typography, TextField, Link } from "@mui/material";
import { styled } from "@mui/material/styles";
import GreenButton from "@/components/greenbutton";
import { useRouter } from "next/navigation"; 
import { PATHS } from "@/configs/constants/paths"; 

const OtpInput = styled(TextField)(({ theme }) => ({
  "& .MuiInputBase-root": {
    width: 50,
    height: 50,
    textAlign: "center",
    fontWeight: 600,
    fontSize: "1.2rem",
    borderRadius: theme.spacing(1.5),
    backgroundColor: "#FAFAFA",
    border: "1px solid transparent",
    transition: "0.2s ease-in-out",
    "&:hover": {
      borderColor: "#121212",
    },
    "&.Mui-focused": {
      borderColor: "#FAFAFA",
      boxShadow: "0 0 0 2px rgba(18,18,18,0.2)",
    },
  },
  "& input": {
    textAlign: "center",
    padding: 0,
  },
}));

const VerificationPage = () => {
  const [otp, setOtp] = React.useState(["", "", "", ""]);
  const router = useRouter(); 

  const handleChange = (value: string, index: number) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      
      if (value && index < otp.length - 1) {
        const next = document.getElementById(`otp-${index + 1}`);
        next?.focus();
      }

      if (newOtp.every((digit) => digit !== "")) {
        setTimeout(() => {
          router.push(PATHS.AUTH.newPassword); 
        }, 500);
      }
    }
  };

  const handleContinue = () => {
    if (otp.every((digit) => digit !== "")) {
      router.push(PATHS.AUTH.newPassword);
    } else {
      alert("Please enter the complete code");
    }
  };

  return (
    <Box className="flex min-h-screen bg-[#F4F7F7] items-center justify-center p-4">
      <Box className="flex flex-col lg:flex-row w-full max-w-5xl rounded-2xl gap-6">
        {/* Left: Verification Form */}
        <Box className="flex-1 flex flex-col justify-between rounded-2xl bg-[#FFFFFF] p-6 sm:p-10">
          <Box>
            <Box className="text-center mb-6">
              <Typography variant="h5" component="h1" className="font-bold text-[#121212] mb-1">
                Verification Code
              </Typography>

              <Typography variant="body2" className="text-[#A6A6A6] text-xs mb-2">
                Please enter the code we just sent to your email
              </Typography>

              <Typography variant="body1" className="font-semibold text-xs text-[#121212]">
                johndoe@gmail.com
              </Typography>
            </Box>

            {/* OTP Inputs */}
            <Box className="flex justify-center gap-3 mb-6">
              {otp.map((digit, i) => (
                <OtpInput
                  key={i}
                  id={`otp-${i}`}
                  variant="standard"
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, i)}
                  inputProps={{ maxLength: 1 }}
                  InputProps={{ disableUnderline: true }}
                />
              ))}
            </Box>

            {/* Resend Link */}
            <Typography
              variant="body2"
              className="text-gray-500 mb-8 text-xs text-center"
            >
              Didn’t receive a code?{" "}
              <Link
                  href={PATHS.AUTH.resetPassword}
                underline="none"
                className="text-[#43933B] font-medium hover:underline"
              >
                Resend
              </Link>
            </Typography>

            {/* Continue Button */}
            <Box className="mt-6 flex justify-center w-full">
              <GreenButton onClick={handleContinue}>Continue</GreenButton>
            </Box>
          </Box>

          <Box className="mt-8 text-center text-[#121212] text-xs">
            <Typography variant="body2">
              Need help?{" "}
              <Link
                href="#"
                underline="none"
                className="text-green-500 hover:text-green-700 font-semibold"
              >
                Contact Support
              </Link>
            </Typography>
          </Box>
        </Box>

        {/* Right: Image */}
        <Box className="flex-1 flex items-center justify-center">
          <img
            src="/Rectangle.svg"
            alt="Verification Illustration"
            className="w-full h-auto object-contain"
          />
        </Box>
      </Box>
    </Box>
  );
};

export default VerificationPage;
