
export const adminOnly = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            message: "Access denied. Admin only."
        });
    }

    next();
};

export const shopkeeperOnly = (req, res, next) => {
    if (req.user.role !== "shopkeeper") {
        return res.status(403).json({
            message: "Access denied. Customer only."
        });
    }

    next();
};


export const customerOnly = (req, res, next) => {
    if (req.user.role !== "customer") {
        return res.status(403).json({
            message: "Access denied. Customer only."
        });
    }

    next();
};
