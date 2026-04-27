package com.example;

import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet("/EligibilityServlet")
public class EligibilityServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;

    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();

        String name = request.getParameter("name");
        String ageStr = request.getParameter("age");

        out.println("<html><body>");
        if (name != null && ageStr != null) {
            try {
                int age = Integer.parseInt(ageStr);
                out.println("<h2>Eligibility Result</h2>");
                out.println("<p>Name: " + name + "</p>");
                out.println("<p>Age: " + age + "</p>");
                
                if (age >= 18) {
                    out.println("<h3 style='color: green;'>Congratulations! You are eligible.</h3>");
                } else {
                    out.println("<h3 style='color: red;'>Sorry, you are not eligible.</h3>");
                }
            } catch (NumberFormatException e) {
                out.println("<h3 style='color: red;'>Invalid age provided. Please enter a valid number.</h3>");
            }
        } else {
            out.println("<h3 style='color: red;'>Please provide both name and age.</h3>");
        }
        
        out.println("<br><a href='index.html'>Go Back</a>");
        out.println("</body></html>");
    }
}
