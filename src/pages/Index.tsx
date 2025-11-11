import { useState } from "react";
import { Upload, Shield, Languages, Brain, CheckCircle, AlertTriangle, XCircle, FileText, Sparkles, Users, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const Index = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [analysisType, setAnalysisType] = useState<"generic" | "customized">("generic");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      setSelectedFile(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setSelectedFile(files[0]);
    }
  };

  const handleSampleImage = async () => {
    try {
      const response = await fetch('/sample-food-label.jpg');
      const blob = await response.blob();
      const file = new File([blob], 'sample-food-label.jpg', { type: 'image/jpeg' });
      setSelectedFile(file);
    } catch (error) {
      console.error('Error loading sample image:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-yellow" />
            </div>
            <span className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">
              FoodConnect
            </span>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">
              How It Works
            </a>
            <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">
              Features
            </a>
            <a href="#community" className="text-sm font-medium hover:text-primary transition-colors">
              Community
            </a>
          </nav>
          <Button variant="outline" className="hidden md:inline-flex">
            Sign In
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6bTAgMTZjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6bTE2LTE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-yellow" />
              <span className="text-sm font-medium text-yellow">Powered by AI & FSSAI Verification</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-yellow mb-6 leading-tight">
              Know What You're <br />
              <span className="text-yellow/90">Really Eating</span>
            </h1>
            
            <p className="text-lg md:text-xl text-yellow/90 mb-12 max-w-2xl mx-auto">
              Upload any food package label and get instant AI-powered analysis of ingredients, 
              safety ratings, and personalized health insights in your language.
            </p>

            {/* Upload Box */}
            <div className="max-w-2xl mx-auto">
              <Card
                className={`relative bg-white/95 backdrop-blur p-8 md:p-12 border-2 border-dashed transition-all ${
                  isDragging ? "border-primary bg-primary-light/20 scale-[1.02]" : "border-muted-foreground/30"
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <Upload className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-semibold mb-2">Upload Food Label</h3>
                    <p className="text-muted-foreground mb-4">
                      Drag & drop or click to upload a photo of any food package
                    </p>
                  </div>

                  {/* Analysis Type Selection */}
                  <div className="w-full max-w-md mb-6">
                    <Label className="text-sm font-medium mb-3 block">Select Analysis Type</Label>
                    <RadioGroup
                      value={analysisType}
                      onValueChange={(value) => setAnalysisType(value as "generic" | "customized")}
                      className="grid grid-cols-2 gap-4"
                    >
                      <div>
                        <RadioGroupItem
                          value="generic"
                          id="generic"
                          className="peer sr-only"
                        />
                        <Label
                          htmlFor="generic"
                          className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-background p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all"
                        >
                          <Brain className="mb-2 h-6 w-6" />
                          <span className="font-semibold">Generic</span>
                          <span className="text-xs text-muted-foreground text-center mt-1">
                            Standard ingredient analysis
                          </span>
                        </Label>
                      </div>
                      <div>
                        <RadioGroupItem
                          value="customized"
                          id="customized"
                          className="peer sr-only"
                        />
                        <Label
                          htmlFor="customized"
                          className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-background p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all"
                        >
                          <Shield className="mb-2 h-6 w-6" />
                          <span className="font-semibold">Customized</span>
                          <span className="text-xs text-muted-foreground text-center mt-1">
                            Based on your health profile
                          </span>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="w-full max-w-md">
                    <input
                      type="file"
                      id="file-upload"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                    <Button 
                      size="lg" 
                      className="w-full bg-gradient-hero hover:opacity-90 text-yellow"
                      onClick={() => document.getElementById('file-upload')?.click()}
                    >
                      <FileText className="w-5 h-5 mr-2" />
                      Choose File
                    </Button>
                    {selectedFile && (
                      <p className="text-sm text-success mt-2 text-center">
                        Selected: {selectedFile.name}
                      </p>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Supports JPG, PNG • Max 10MB
                  </p>
                </div>
              </Card>
              
              <Button 
                variant="link" 
                className="mt-4 text-yellow hover:text-yellow/80"
                onClick={handleSampleImage}
              >
                Try with a sample image →
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 hover:shadow-medium transition-shadow">
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-success" />
              </div>
              <h3 className="font-semibold text-lg mb-2">AI-Powered Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Advanced ML algorithms analyze ingredients and provide instant safety ratings
              </p>
            </Card>

            <Card className="p-6 hover:shadow-medium transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">FSSAI Verification</h3>
              <p className="text-sm text-muted-foreground">
                Cross-check products against FSSAI database to detect fraud and ensure authenticity
              </p>
            </Card>

            <Card className="p-6 hover:shadow-medium transition-shadow">
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center mb-4">
                <Languages className="w-6 h-6 text-warning" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Regional Languages</h3>
              <p className="text-sm text-muted-foreground">
                Available in Hindi, Tamil, Bengali, and more with voice feedback support
              </p>
            </Card>

            <Card className="p-6 hover:shadow-medium transition-shadow">
              <div className="w-12 h-12 bg-danger/10 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-danger" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Personalized Insights</h3>
              <p className="text-sm text-muted-foreground">
                Get customized analysis based on your allergies, health conditions, and dietary preferences
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Simple, fast, and accurate food analysis in just 4 steps
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                step: "1",
                title: "Upload Image",
                description: "Take a photo or upload an image of your food package label",
                icon: Upload,
              },
              {
                step: "2",
                title: "AI Extraction",
                description: "Our OCR technology extracts text and identifies all ingredients",
                icon: Brain,
              },
              {
                step: "3",
                title: "Safety Analysis",
                description: "AI analyzes each ingredient and checks FSSAI database for verification",
                icon: Shield,
              },
              {
                step: "4",
                title: "Get Results",
                description: "Receive color-coded safety ratings with detailed explanations",
                icon: CheckCircle,
              },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center text-yellow font-bold text-xl mb-4">
                    {item.step}
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Rating System */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Color-Coded Safety Ratings</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Instantly understand the safety level of ingredients with our intuitive traffic light system
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="p-6 border-2 border-success hover:shadow-medium transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-safe rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-yellow" />
                </div>
                <h3 className="font-bold text-xl text-success">Safe</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Ingredients approved by health authorities with no known health risks
              </p>
              <div className="bg-success-light rounded-lg p-3">
                <p className="text-xs font-medium">Example: INS330 - Citric Acid</p>
                <p className="text-xs text-muted-foreground mt-1">Natural preservative, safe for consumption</p>
              </div>
            </Card>

            <Card className="p-6 border-2 border-warning hover:shadow-medium transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-warning rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-yellow" />
                </div>
                <h3 className="font-bold text-xl text-warning">Caution</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Safe in limited quantities but may cause issues for sensitive individuals
              </p>
              <div className="bg-warning-light rounded-lg p-3">
                <p className="text-xs font-medium">Example: MSG - Monosodium Glutamate</p>
                <p className="text-xs text-muted-foreground mt-1">May trigger sensitivity in some people</p>
              </div>
            </Card>

            <Card className="p-6 border-2 border-danger hover:shadow-medium transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-danger rounded-full flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-yellow" />
                </div>
                <h3 className="font-bold text-xl text-danger">Avoid</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Contains harmful ingredients that should be avoided or consumed rarely
              </p>
              <div className="bg-danger-light rounded-lg p-3">
                <p className="text-xs font-medium">Example: Trans Fats</p>
                <p className="text-xs text-muted-foreground mt-1">Linked to heart disease, avoid consumption</p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Community</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Over 50,000 users trust FoodConnect to make informed food choices every day
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            <Card className="p-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Priya R., Mumbai</p>
                  <p className="font-medium mb-2">"Life-changing for my diabetic diet"</p>
                  <p className="text-sm text-muted-foreground">
                    "As a diabetic, I need to watch my sugar intake carefully. FoodConnect helps me 
                    quickly identify hidden sugars in packaged foods. The voice feedback in Hindi is perfect for my parents too!"
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Rajesh K., Bangalore</p>
                  <p className="font-medium mb-2">"Caught multiple fake products"</p>
                  <p className="text-sm text-muted-foreground">
                    "I discovered several products in my local store that weren't FSSAI verified. 
                    FoodConnect's fraud detection saved my family from potentially harmful foods."
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="text-center">
            <Button size="lg" className="bg-gradient-hero hover:opacity-90 text-white">
              Join Community Forum
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6bTAgMTZjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6bTE2LTE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Start Analyzing Your Food Today
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Join thousands of Indians making smarter, safer food choices with AI-powered analysis
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                <Upload className="w-5 h-5 mr-2" />
                Upload Now
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 bg-white/10 border-white text-white hover:bg-white hover:text-primary">
                Try Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-hero rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold">FoodConnect</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Making food safety transparent and accessible for everyone
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>AI Analysis</li>
                <li>FSSAI Verification</li>
                <li>Regional Languages</li>
                <li>Voice Support</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>How It Works</li>
                <li>Community Forum</li>
                <li>Safety Guidelines</li>
                <li>API Documentation</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>About Us</li>
                <li>Contact</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 2024 FoodConnect. All rights reserved. Made with ❤️ for Indian food safety.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
