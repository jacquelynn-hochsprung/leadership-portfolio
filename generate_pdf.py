from fpdf import FPDF
import os

class PDF(FPDF):
    def header(self):
        # Gradient Header (Simulated with Image or Solid Color)
        # Since FPDF doesn't support gradients easily, we'll use the Navy Blue from the site
        self.set_fill_color(15, 23, 42) # #0F172A (Navy)
        self.rect(0, 0, 210, 40, 'F')
        
        # Title
        self.set_font('Times', 'B', 24) # Times is close to Garamond
        self.set_text_color(255, 255, 255)
        self.set_xy(20, 12)
        self.cell(0, 10, 'Digital Product Innovation CoP', 0, 1, 'L')
        
        # Subtitle
        self.set_font('Arial', '', 12)
        self.set_text_color(20, 184, 166) # #14b8a6 (Teal)
        self.set_xy(20, 24)
        self.cell(0, 10, 'Implementation Guide | Strategic Framework', 0, 1, 'L')
        
        self.ln(20)

    def footer(self):
        self.set_y(-15)
        self.set_font('Arial', 'I', 8)
        self.set_text_color(128, 128, 128)
        self.cell(0, 10, 'Page ' + str(self.page_no()) + ' | Jacquelynn Hochsprung Leadership Portfolio', 0, 0, 'C')

    def chapter_title(self, title):
        self.set_font('Times', 'B', 16)
        self.set_text_color(15, 23, 42) # Navy
        self.cell(0, 10, title, 0, 1, 'L')
        self.ln(2)
        # Teal underline
        self.set_draw_color(20, 184, 166)
        self.set_line_width(0.5)
        self.line(self.get_x(), self.get_y(), self.get_x() + 170, self.get_y())
        self.ln(5)

    def chapter_body(self, body):
        self.set_font('Arial', '', 11)
        self.set_text_color(51, 65, 85) # Slate-700
        self.multi_cell(0, 6, body)
        self.ln()

    def bullet_point(self, text):
        self.set_font('Arial', '', 11)
        self.set_text_color(51, 65, 85)
        self.cell(5) # Indent
        self.cell(5, 6, chr(149), 0, 0) # Bullet char
        self.multi_cell(0, 6, text)
        self.ln(1)

pdf = PDF()
pdf.add_page()
pdf.set_auto_page_break(auto=True, margin=25)

# Introduction
pdf.set_font('Arial', '', 11)
pdf.set_text_color(51, 65, 85)
pdf.multi_cell(0, 6, "This implementation guide provides practical tips and strategies for successfully running your Digital Product Innovation Community of Practice. Use these recommendations to create an engaging, productive, and sustainable learning environment for your multi-disciplinary team.")
pdf.ln(10)

# Practical Tips
pdf.chapter_title("Practical Tips for Success")

pdf.set_font('Arial', 'B', 12)
pdf.cell(0, 8, "Session Management", 0, 1)
pdf.bullet_point("Time Management: Keep sessions to 60 minutes with a clear agenda distributed 24 hours in advance")
pdf.bullet_point("Engagement: Use interactive formats including polls, breakout rooms, and collaborative digital tools")
pdf.bullet_point("Documentation: Assign a rotating note-taker to capture key insights and action items")
pdf.bullet_point("Follow-up: Send session summaries and action items within 24 hours to maintain momentum")
pdf.ln(2)

pdf.set_font('Arial', 'B', 12)
pdf.cell(0, 8, "Creating Psychological Safety", 0, 1)
pdf.bullet_point("Ground Rules: Establish 'Vegas rules' - what's shared here stays here for confidential discussions")
pdf.bullet_point("Vulnerability: Leaders should model vulnerability by sharing their own challenges and failures")
pdf.bullet_point("No Judgment Zone: Emphasize learning over being 'right' and celebrate questions as much as answers")
pdf.bullet_point("Celebration: Acknowledge contributions and celebrate small wins to build positive momentum")
pdf.ln(2)

pdf.set_font('Arial', 'B', 12)
pdf.cell(0, 8, "Addressing Job Security Concerns", 0, 1)
pdf.bullet_point("Focus on Growth: Frame discussions around skill development and career advancement opportunities")
pdf.bullet_point("Market Relevance: Highlight how these skills increase marketability both within and outside the organization")
pdf.bullet_point("Internal Opportunities: Discuss how cross-skilling opens new internal career paths and project opportunities")
pdf.bullet_point("Network Building: Emphasize the value of building strong professional relationships and support systems")
pdf.ln(2)

pdf.set_font('Arial', 'B', 12)
pdf.cell(0, 8, "Leveraging Diverse Expertise", 0, 1)
pdf.bullet_point("Rotating Leadership: Have different members lead sessions based on their areas of expertise")
pdf.bullet_point("Peer Teaching: Encourage members to teach each other and share real-world experiences")
pdf.bullet_point("Real-World Applications: Use actual work challenges as case studies and learning opportunities")
pdf.bullet_point("Cross-Pollination: Deliberately mix perspectives from different disciplines in discussions")
pdf.ln(5)

# Measuring Success
pdf.chapter_title("Measuring Success & Sustainability")
pdf.bullet_point("Quarterly Check-ins: Assess progress and adjust the program based on feedback")
pdf.bullet_point("Skill Assessments: Track learning progress in key competency areas")
pdf.bullet_point("Collaboration Metrics: Monitor increased cross-functional collaboration")
pdf.bullet_point("Career Impact: Track promotions, role changes, and new opportunities")
pdf.bullet_point("Alumni Network: Create a broader network as people move to new roles")
pdf.bullet_point("Knowledge Repository: Build a shared library of resources and learnings")
pdf.bullet_point("Mentorship: Pair experienced members with newer team members")
pdf.bullet_point("Expansion: Consider how to scale successful elements to other teams")
pdf.ln(5)

# Resources
pdf.add_page()
pdf.chapter_title("Resource Recommendations")

pdf.set_font('Arial', 'B', 12)
pdf.cell(0, 8, "Essential Reading", 0, 1)
pdf.bullet_point("'The Lean Startup' by Eric Ries")
pdf.bullet_point("'Inspired' by Marty Cagan")
pdf.bullet_point("'The Design of Everyday Things' by Don Norman")
pdf.bullet_point("'Switch' by Chip Heath and Dan Heath")
pdf.bullet_point("'Crossing the Chasm' by Geoffrey Moore")
pdf.ln(2)

pdf.set_font('Arial', 'B', 12)
pdf.cell(0, 8, "Collaboration Tools", 0, 1)
pdf.bullet_point("Miro or Mural for visual collaboration and mapping")
pdf.bullet_point("Slack or Teams for ongoing communication")
pdf.bullet_point("Notion or Confluence for knowledge management")
pdf.bullet_point("Survey tools (SurveyMonkey, Typeform) for feedback")
pdf.bullet_point("Zoom or Teams for virtual sessions")
pdf.ln(2)

pdf.set_font('Arial', 'B', 12)
pdf.cell(0, 8, "Online Learning Platforms", 0, 1)
pdf.bullet_point("Product School courses and certifications")
pdf.bullet_point("Coursera AI for Healthcare specialization")
pdf.bullet_point("LinkedIn Learning change management courses")
pdf.bullet_point("Udemy UX/UI design courses")
pdf.ln(5)

# Timeline
pdf.chapter_title("Implementation Timeline")
pdf.set_font('Arial', 'B', 12)
pdf.cell(0, 8, "Pre-Launch (2 weeks before Week 1)", 0, 1)
pdf.bullet_point("Send calendar invites and initial communication about the CoP")
pdf.bullet_point("Set up collaboration tools and shared workspaces")
pdf.bullet_point("Prepare materials for the first session")
pdf.bullet_point("Conduct brief one-on-one conversations with each member to understand their goals")
pdf.ln(2)

pdf.set_font('Arial', 'B', 12)
pdf.cell(0, 8, "Monthly Reviews", 0, 1)
pdf.bullet_point("Collect feedback through brief surveys after every 3-4 sessions")
pdf.bullet_point("Adjust content and format based on group needs and interests")
pdf.bullet_point("Celebrate milestones and acknowledge individual contributions")
pdf.bullet_point("Document lessons learned and best practices for future iterations")
pdf.ln(5)

# Metrics
pdf.chapter_title("Key Success Metrics")
pdf.bullet_point("Engagement: 80%+ attendance rate")
pdf.bullet_point("Learning: Measurable skill improvement")
pdf.bullet_point("Application: Real-world implementation of concepts")
pdf.bullet_point("Collaboration: Increased cross-functional projects")
pdf.bullet_point("Satisfaction: High Net Promoter Score for the program")
pdf.ln(5)

# Conclusion
pdf.chapter_title("Conclusion")
pdf.chapter_body("The success of your Digital Product Innovation CoP depends on creating a safe, engaging, and practical learning environment. Focus on building strong relationships, encouraging vulnerability and curiosity, and always connecting learning back to real-world applications. Remember that this is a journey of continuous improvement - be willing to adapt and evolve the program based on your team's needs and feedback.")

output_path = "/home/ubuntu/leadership-portfolio/client/public/Digital_Product_Innovation_CoP_Implementation_Guide.pdf"
pdf.output(output_path)
print(f"PDF generated at: {output_path}")
