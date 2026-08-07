package com.arcpilot.arcpilot_backend.dto;

public class DashboardResponse {

    private long totalBills;
    private long pendingBills;
    private long paidBills;

    private double totalPendingAmount;
    private double totalPaidAmount;

    // New fields
    private double walletBalance;
    private double reserveBalance;
    private String aiStatus;
    private String network;

    public DashboardResponse() {
    }

    public DashboardResponse(
            long totalBills,
            long pendingBills,
            long paidBills,
            double totalPendingAmount,
            double totalPaidAmount,
            double walletBalance,
            double reserveBalance,
            String aiStatus,
            String network
    ) {
        this.totalBills = totalBills;
        this.pendingBills = pendingBills;
        this.paidBills = paidBills;
        this.totalPendingAmount = totalPendingAmount;
        this.totalPaidAmount = totalPaidAmount;
        this.walletBalance = walletBalance;
        this.reserveBalance = reserveBalance;
        this.aiStatus = aiStatus;
        this.network = network;
    }

    public long getTotalBills() {
        return totalBills;
    }

    public void setTotalBills(long totalBills) {
        this.totalBills = totalBills;
    }

    public long getPendingBills() {
        return pendingBills;
    }

    public void setPendingBills(long pendingBills) {
        this.pendingBills = pendingBills;
    }

    public long getPaidBills() {
        return paidBills;
    }

    public void setPaidBills(long paidBills) {
        this.paidBills = paidBills;
    }

    public double getTotalPendingAmount() {
        return totalPendingAmount;
    }

    public void setTotalPendingAmount(double totalPendingAmount) {
        this.totalPendingAmount = totalPendingAmount;
    }

    public double getTotalPaidAmount() {
        return totalPaidAmount;
    }

    public void setTotalPaidAmount(double totalPaidAmount) {
        this.totalPaidAmount = totalPaidAmount;
    }

    public double getWalletBalance() {
        return walletBalance;
    }

    public void setWalletBalance(double walletBalance) {
        this.walletBalance = walletBalance;
    }

    public double getReserveBalance() {
        return reserveBalance;
    }

    public void setReserveBalance(double reserveBalance) {
        this.reserveBalance = reserveBalance;
    }

    public String getAiStatus() {
        return aiStatus;
    }

    public void setAiStatus(String aiStatus) {
        this.aiStatus = aiStatus;
    }

    public String getNetwork() {
        return network;
    }

    public void setNetwork(String network) {
        this.network = network;
    }
}