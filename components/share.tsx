"use client";

import React, { useState } from "react";
import {
  Copy,
  Mail,
  MessageCircle,
  Twitter,
  Facebook,
  Linkedin,
  QrCode,
  Download,
  Check,
  Share2,
} from "lucide-react";
import Application from "./application";
import TitleBar from "./title-bar";
import { useProcesses } from "@/hooks/useProcesses";
import { useTheme } from "@/hooks/useTheme";

interface ShareProps {
  processId: string;
}

function Share({ processId }: ShareProps) {
  const {
    processes,
    updateProcessPosition,
    setProcessVisibility,
    removeProcess,
  } = useProcesses();

  const [copied, setCopied] = useState(false);
  const [shareUrl] = useState("https://protoframe.app/prototype/demo-project");
  const [shareTitle] = useState("Check out my ProtoFrame prototype");
  const [shareDescription] = useState(
    "I've been working on this interactive prototype using ProtoFrame. Take a look and let me know what you think!"
  );

  // Get the current process using the passed processId
  const currentProcess = processes.find((p) => p.id === processId);

  const handleClose = () => {
    if (currentProcess) {
      removeProcess(currentProcess.id);
    }
  };

  const handlePositionChange = (x: number, y: number) => {
    if (currentProcess) {
      updateProcessPosition(currentProcess.id, x, y);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  const handleShare = (platform: string) => {
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedTitle = encodeURIComponent(shareTitle);
    const encodedDescription = encodeURIComponent(shareDescription);

    let shareLink = "";

    switch (platform) {
      case "twitter":
        shareLink = `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`;
        break;
      case "facebook":
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
        break;
      case "linkedin":
        shareLink = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
        break;
      case "email":
        shareLink = `mailto:?subject=${encodedTitle}&body=${encodedDescription}%0A%0A${encodedUrl}`;
        break;
      case "sms":
        shareLink = `sms:?body=${encodedTitle}%20${encodedUrl}`;
        break;
    }

    if (shareLink) {
      window.open(shareLink, "_blank", "width=600,height=400");
    }
  };

  const generateQRCode = () => {
    // In a real app, you'd generate an actual QR code
    console.log("Generate QR code for:", shareUrl);
  };

  const downloadAsImage = () => {
    // In a real app, you'd generate and download a shareable image
    console.log("Download shareable image");
  };

  return (
    <Application
      className="flex flex-col overflow-hidden h-full bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100"
      processId={processId}
      isResizable={true}
    >
      {/* Title Bar */}
      <TitleBar
        title="Share Prototype"
        processId={processId}
        onClose={handleClose}
        onPositionChange={handlePositionChange}
      />

      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-700 text-white p-8 flex-shrink-0">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center">
            <Share2 className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Share Your Prototype</h1>
            <p className="text-green-100">Get feedback and collaborate</p>
          </div>
        </div>
        <p className="text-lg opacity-90">
          Share your ProtoFrame prototype with others to get feedback and
          collaborate effectively
        </p>
      </div>

      {/* Main Content - Expand to fill available space */}
      <div className="flex-1 overflow-auto modern-scrollbar min-h-0">
        <div className="p-8 h-full">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Copy Link Section */}
            <section>
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                Copy Link
              </h2>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                <div className="flex items-center space-x-3">
                  <input
                    value={shareUrl}
                    readOnly
                    className="flex-1 px-4 py-3 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors duration-200 flex items-center gap-2"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">
                  Anyone with this link can view your prototype
                </p>
              </div>
            </section>

            {/* Social Media Sharing */}
            <section>
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                Share on Social Media
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => handleShare("twitter")}
                  className="flex flex-col items-center p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 group"
                >
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-3 group-hover:bg-blue-200 dark:group-hover:bg-blue-800/50 transition-colors duration-200">
                    <Twitter className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    Twitter
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Share on X
                  </span>
                </button>

                <button
                  onClick={() => handleShare("facebook")}
                  className="flex flex-col items-center p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 group"
                >
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-3 group-hover:bg-blue-200 dark:group-hover:bg-blue-800/50 transition-colors duration-200">
                    <Facebook className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    Facebook
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Share on Facebook
                  </span>
                </button>

                <button
                  onClick={() => handleShare("linkedin")}
                  className="flex flex-col items-center p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 group"
                >
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-3 group-hover:bg-blue-200 dark:group-hover:bg-blue-800/50 transition-colors duration-200">
                    <Linkedin className="h-6 w-6 text-blue-700 dark:text-blue-400" />
                  </div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    LinkedIn
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Share on LinkedIn
                  </span>
                </button>
              </div>
            </section>

            {/* Direct Communication */}
            <section>
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                Send Directly
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => handleShare("email")}
                  className="flex items-center p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 group"
                >
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mr-4 group-hover:bg-green-200 dark:group-hover:bg-green-800/50 transition-colors duration-200">
                    <Mail className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="text-left">
                    <span className="font-medium text-gray-700 dark:text-gray-300 block">
                      Email
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Send via email
                    </span>
                  </div>
                </button>

                <button
                  onClick={() => handleShare("sms")}
                  className="flex items-center p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 group"
                >
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mr-4 group-hover:bg-purple-200 dark:group-hover:bg-purple-800/50 transition-colors duration-200">
                    <MessageCircle className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="text-left">
                    <span className="font-medium text-gray-700 dark:text-gray-300 block">
                      SMS
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Send via text
                    </span>
                  </div>
                </button>
              </div>
            </section>

            {/* Additional Options */}
            <section>
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                More Options
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={generateQRCode}
                  className="flex items-center p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 group"
                >
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mr-4 group-hover:bg-orange-200 dark:group-hover:bg-orange-800/50 transition-colors duration-200">
                    <QrCode className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div className="text-left">
                    <span className="font-medium text-gray-700 dark:text-gray-300 block">
                      QR Code
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Generate QR code
                    </span>
                  </div>
                </button>

                <button
                  onClick={downloadAsImage}
                  className="flex items-center p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 group"
                >
                  <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center mr-4 group-hover:bg-red-200 dark:group-hover:bg-red-800/50 transition-colors duration-200">
                    <Download className="h-6 w-6 text-red-600 dark:text-red-400" />
                  </div>
                  <div className="text-left">
                    <span className="font-medium text-gray-700 dark:text-gray-300 block">
                      Save Image
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Download shareable image
                    </span>
                  </div>
                </button>
              </div>
            </section>

            {/* Share Settings */}
            <section>
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                Share Settings
              </h2>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    Link expires:
                  </span>
                  <select className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Never</option>
                    <option>1 day</option>
                    <option>1 week</option>
                    <option>1 month</option>
                  </select>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    Access level:
                  </span>
                  <select className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>View only</option>
                    <option>Comment</option>
                    <option>Edit</option>
                  </select>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-800 flex-shrink-0">
        <div className="max-w-4xl mx-auto text-center text-sm text-gray-500 dark:text-gray-400">
          <p>
            Share your prototype and get valuable feedback from your team and
            stakeholders.
          </p>
        </div>
      </div>
    </Application>
  );
}

export default Share;
