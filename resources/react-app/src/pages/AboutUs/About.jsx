
import React, { useEffect, useState } from "react";
import BreadcrumbsNav from "../../components/BreadcrumbsNav/BreadcrumbsNav";
import generalService from "../../services/generalService";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";

import aboutusphoto from "../../assets/AboutUs/01.jpg";
import aboutusphoto2 from "../../assets/AboutUs/vira-products.png";

import CertificateComponent from "../../components/Certificates/CertificateComponent";
import Loading from "../../components/Loading/Loading";

import "./About.css";

const About = () => {
    const { t, i18n } = useTranslation();

    const [loading, setLoading] = useState(true);
    const [loadingFade, setLoadingFade] = useState(false);
    const [page, setPage] = useState(null);

    useEffect(() => {
        let active = true;

        const getAboutus = async () => {
            try {
                await generalService.getAboutUs(i18n.language);
            } catch (error) {
                console.error(error);
            }
        };

        const getCertificate = async () => {
            try {
                await generalService.getCertificate(
                    i18n.language
                );
            } catch (error) {
                console.error(error);
            }
        };

        const getPage = async () => {
            try {
                const result = await generalService.getPage(
                    i18n.language,
                    "hakkimizda"
                );

                if (active) {
                    setPage(result);
                }
            } catch (error) {
                console.error(error);
            }
        };

        getAboutus();
        getPage();
        getCertificate();

        return () => {
            active = false;
        };
    }, [i18n.language]);

    useEffect(() => {
        window.scrollTo(0, 0);

        const fadeTimer = setTimeout(() => {
            setLoadingFade(true);
        }, 1500);

        const loadingTimer = setTimeout(() => {
            setLoading(false);
        }, 2100);

        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(loadingTimer);
        };
    }, []);

    const animationLeft = {
        initial: {
            opacity: 0,
            x: -40,
        },
        whileInView: {
            opacity: 1,
            x: 0,
        },
        viewport: {
            once: true,
            amount: 0.15,
        },
        transition: {
            duration: 0.65,
            ease: "easeOut",
        },
    };

    const animationRight = {
        initial: {
            opacity: 0,
            x: 40,
        },
        whileInView: {
            opacity: 1,
            x: 0,
        },
        viewport: {
            once: true,
            amount: 0.15,
        },
        transition: {
            duration: 0.65,
            ease: "easeOut",
        },
    };

    return (
        <>
            <Helmet>
                <meta charSet="utf-8" />

                <title>
                    {page?.meta_title || "Vira Gas Springs"}
                </title>

                <link
                    rel="canonical"
                    href="/hakkimizda"
                />

                <meta
                    name="description"
                    content={
                        page?.meta_description ||
                        "Vira Gas Springs"
                    }
                />
            </Helmet>

            {/* LOADING */}

            {loading && (
                <Loading loadingFade={loadingFade} />
            )}

            {/* MEVCUT BANNER */}

            <BreadcrumbsNav
                imageSrc={page?.image}
                text={page?.title}
            />

            <main className="vira-about">

                {/* ====================================
                    FİRMA PROFİLİ
                ==================================== */}

                <section className="vira-profile">

                    {/* DEKORATİF ARKA PLAN */}

                    <div
                        className="vira-profile-background"
                        aria-hidden="true"
                    >
                        <svg
                            viewBox="0 0 1600 650"
                            preserveAspectRatio="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <defs>
                                <linearGradient
                                    id="viraSilverGradient"
                                    x1="0"
                                    y1="0"
                                    x2="1"
                                    y2="1"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor="#ffffff"
                                    />

                                    <stop
                                        offset="100%"
                                        stopColor="#d6dee9"
                                    />
                                </linearGradient>

                                <linearGradient
                                    id="viraNavyGradient"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor="#243b58"
                                    />

                                    <stop
                                        offset="55%"
                                        stopColor="#9aadc4"
                                    />

                                    <stop
                                        offset="100%"
                                        stopColor="#e5ebf3"
                                    />
                                </linearGradient>

                                <linearGradient
                                    id="viraWhiteGradient"
                                    x1="0"
                                    y1="0"
                                    x2="1"
                                    y2="1"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor="#ffffff"
                                    />

                                    <stop
                                        offset="100%"
                                        stopColor="#f0f3f8"
                                    />
                                </linearGradient>
                            </defs>

                            {/* BEYAZ KAVİS */}

                            <path
                                d="
                                    M 870 0
                                    C 830 130, 720 210, 470 310
                                    C 720 240, 870 190, 1010 0
                                    Z
                                "
                                fill="url(#viraWhiteGradient)"
                            />

                            {/* METALİK GRİ GEÇİŞ */}

                            <path
                                d="
                                    M 1010 0
                                    C 900 165, 730 280, 470 340
                                    C 750 300, 920 200, 1100 0
                                    Z
                                "
                                fill="url(#viraSilverGradient)"
                                opacity="0.45"
                            />

                            {/* LACİVERT KAVİS */}

                            <path
                                d="
                                    M 1600 135
                                    C 1450 175, 1320 280, 1190 395
                                    C 1090 485, 960 570, 850 650
                                    L 1600 650
                                    Z
                                "
                                fill="url(#viraNavyGradient)"
                            />

                            {/* BEYAZ İNCE GEÇİŞ */}

                            <path
                                d="
                                    M 1600 85
                                    C 1450 140, 1320 245, 1190 375
                                    C 1320 270, 1450 175, 1600 135
                                    Z
                                "
                                fill="#ffffff"
                                opacity="0.7"
                            />

                            {/* KIRMIZI MARKA ÇİZGİSİ */}

                            <path
                                d="
                                    M 1600 65
                                    C 1460 125, 1345 215, 1220 335
                                "
                                stroke="#e32228"
                                strokeWidth="6"
                                fill="none"
                            />
                        </svg>
                    </div>

                    <div className="vira-profile-container">

                        {/* SOL METİN ALANI */}

                        <motion.div
                            {...animationLeft}
                            className="vira-profile-content"
                        >
                            <div className="vira-heading">
                                <span
                                    className="vira-heading-slash"
                                    aria-hidden="true"
                                />

                                <h1>
                                    {t("AboutUsFirstTitle")}
                                </h1>
                            </div>

                            <div className="vira-profile-description">

                                <p>
                                    <strong>
                                        {t("AboutUsViraGas")}
                                    </strong>{" "}

                                    {t("AboutUsContentOne")}
                                </p>

                                <p>
                                    {t("AboutUsContentTwo1")}{" "}

                                    <strong>
                                        {t("AboutUsViraGas")}
                                    </strong>{" "}

                                    {t("AboutUsContentTwo2")}
                                </p>

                                <p>
                                    <strong>
                                        {t("AboutUsViraGas")}
                                    </strong>{" "}

                                    {t("AboutUsContentThree")}
                                </p>

                                <p>
                                    <strong>
                                        {t("AboutUsViraGas")}
                                    </strong>{" "}

                                    {t("AboutUsContentFour")}
                                </p>

                            </div>
                        </motion.div>

                        {/* SAĞ ÜRÜN GÖRSELİ */}

                        <motion.div
                            {...animationRight}
                            className="vira-profile-visual"
                        >
                            <img
                                src={aboutusphoto2}
                                alt="Vira Gas Springs"
                                className="vira-profile-image"
                                fetchPriority="high"
                            />
                        </motion.div>

                    </div>
                </section>

                {/* ====================================
                    İKİNCİ KURUMSAL İÇERİK
                ==================================== */}

                <section className="vira-company-section">

                    <div className="vira-company-container">

                        {/* SOL GÖRSEL */}

                        <motion.div
                            {...animationLeft}
                            className="vira-company-visual"
                        >
                            <div
                                className="vira-company-image-decoration"
                                aria-hidden="true"
                            />

                            <img
                                src={aboutusphoto}
                                alt="Vira Gas Springs"
                                className="vira-company-image"
                                loading="lazy"
                            />
                        </motion.div>

                        {/* SAĞ METİN ALANI */}

                        <motion.div
                            {...animationRight}
                            className="vira-company-content"
                        >
                            <div className="vira-heading">

                                <span
                                    className="vira-heading-slash"
                                    aria-hidden="true"
                                />

                                <h2>
                                    {t("AboutUsSecondTitle")}
                                </h2>

                            </div>

                            <div className="vira-profile-description">

                                <p>
                                    {t("AboutUsSecondContentOne")}
                                </p>

                                <p>
                                    {t("AboutUsSecondContentTwo")}
                                </p>

                                <p>
                                    <strong>
                                        {t("AboutUsViraGasTwo")}
                                    </strong>{" "}

                                    {t("AboutUsSecondContentThree")}
                                </p>

                                <p>
                                    {t("AboutUsSecondContentFour")}
                                </p>

                            </div>
                        </motion.div>

                    </div>
                </section>

                {/* ====================================
                    SERTİFİKALAR
                ==================================== */}

                <section className="vira-certificates-section">
                    <CertificateComponent />
                </section>

            </main>
        </>
    );
};

export default About;
